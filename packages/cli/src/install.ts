import { join } from "node:path";
import { exists } from "./utils.js";

export type PackageManager = "pnpm" | "npm" | "yarn";

export async function resolvePackageManager(
  pkg: Record<string, unknown>,
  root: string,
): Promise<PackageManager> {
  const declaredManager = String(pkg.packageManager ?? "").split("@")[0];
  const hasPnpm = await exists(join(root, "pnpm-lock.yaml"));
  const hasYarn = await exists(join(root, "yarn.lock"));
  const pm = declaredManager || (hasPnpm ? "pnpm" : hasYarn ? "yarn" : "npm");
  if (!["pnpm", "npm", "yarn"].includes(pm)) {
    throw new Error(`Unsupported package manager declaration: ${pm}.`);
  }
  return pm as PackageManager;
}

function declaredVersion(existing: string | undefined): string | undefined {
  if (!existing) return undefined;
  return existing.replace(/^[\^~]/, "");
}

export async function shouldInstallPackage(opts: {
  name: string;
  root: string;
  currentDeps: Record<string, string>;
  targetVersion: string;
  forceInstall: boolean;
}): Promise<boolean> {
  const { name, root, currentDeps, targetVersion, forceInstall } = opts;
  if (forceInstall) return true;
  const declared = currentDeps[name];
  if (!declared) return true;
  const installed = await exists(
    join(root, "node_modules", ...name.split("/"), "package.json"),
  );
  if (!installed) return true;
  if (targetVersion === "latest") return false;
  const pinned = declaredVersion(declared);
  if (pinned !== targetVersion) return true;
  return false;
}

export async function listPackagesToInstall(opts: {
  scope: string;
  brand: string;
  native: boolean;
  version: string;
  currentDeps: Record<string, string>;
  root: string;
  forceInstall: boolean;
  includeCli: boolean;
  cliPackageName: string;
}): Promise<{ runtime: string[]; dev: string[] }> {
  const packages = opts.native
    ? [`${opts.scope}/react-native`, `${opts.scope}/brand-${opts.brand}`]
    : [
        `${opts.scope}/react`,
        `${opts.scope}/brand-${opts.brand}`,
        `${opts.scope}/themes`,
      ];

  const runtime: string[] = [];
  for (const name of packages) {
    if (
      await shouldInstallPackage({
        name,
        root: opts.root,
        currentDeps: opts.currentDeps,
        targetVersion: opts.version,
        forceInstall: opts.forceInstall,
      })
    ) {
      // Each package uses its own version tag — never pin one shared semver across packages.
      runtime.push(`${name}@${opts.version}`);
    }
  }

  const dev: string[] = [];
  if (opts.includeCli) {
    const cliName = opts.cliPackageName;
    if (
      await shouldInstallPackage({
        name: cliName,
        root: opts.root,
        currentDeps: opts.currentDeps,
        targetVersion: opts.version,
        forceInstall: opts.forceInstall,
      })
    ) {
      dev.push(`${cliName}@${opts.version}`);
    }
  }

  return { runtime, dev };
}

/** Always install each design-system package at its own @latest (update path). */
export function listLatestUpgradeSpecs(opts: {
  scope: string;
  brand: string;
  native: boolean;
  includeCli: boolean;
  cliPackageName: string;
  /** Extra brand packages already declared in the consumer. */
  extraBrands?: string[];
}): { runtime: string[]; dev: string[] } {
  const brands = new Set<string>([`brand-${opts.brand}`]);
  for (const extra of opts.extraBrands ?? []) brands.add(extra);

  const runtime: string[] = [];
  if (opts.native) {
    runtime.push(`${opts.scope}/react-native@latest`);
  } else {
    runtime.push(`${opts.scope}/react@latest`);
    runtime.push(`${opts.scope}/themes@latest`);
  }
  for (const brandPkg of brands) {
    runtime.push(`${opts.scope}/${brandPkg}@latest`);
  }

  const dev: string[] = [];
  if (opts.includeCli) {
    dev.push(`${opts.cliPackageName}@latest`);
  }
  return { runtime, dev };
}

export function buildInstallArgs(
  pm: PackageManager,
  runtime: string[],
  dev: string[],
): string[][] {
  const invocations: string[][] = [];
  if (runtime.length) {
    invocations.push(
      pm === "npm" ? ["install", ...runtime] : ["add", ...runtime],
    );
  }
  if (dev.length) {
    if (pm === "npm") {
      invocations.push(["install", "--save-dev", ...dev]);
    } else if (pm === "pnpm") {
      invocations.push(["add", "-D", ...dev]);
    } else {
      invocations.push(["add", "--dev", ...dev]);
    }
  }
  return invocations;
}
