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
