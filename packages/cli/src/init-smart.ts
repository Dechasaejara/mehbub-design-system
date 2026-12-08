import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { collectDoctorIssues, INIT_OPERATOR_HINT } from "./doctor-checks.js";
import { ensureEnvExample, loadInstallEnvironment } from "./env.js";
import {
  buildInstallArgs,
  listPackagesToInstall,
  resolvePackageManager,
} from "./install.js";
import { ensureNpmrc } from "./npmrc.js";
import { cleanScopedPatches } from "./patches.js";
import { run } from "./run.js";
import { slugify } from "./utils.js";
import { ensureAppWiring } from "./wiring.js";

export type InitFlags = {
  framework: string;
  brand: string;
  version: string;
  dryRun: boolean;
  skipInstall: boolean;
  forceInstall: boolean;
  noCli: boolean;
};

export async function initSmart(
  root: string,
  scope: string,
  registry: string,
  cliPackageName: string,
  flags: InitFlags,
) {
  let pkg: Record<string, any>;
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    throw new Error(
      "Run `agency init` from your app root; no readable package.json was found.",
    );
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const detected = deps.expo
    ? "expo"
    : deps["react-native"]
      ? "react-native"
      : deps.next
        ? "next"
        : "react";
  const framework = (flags.framework || detected).toLowerCase();
  if (!["next", "react", "expo", "react-native"].includes(framework)) {
    throw new Error("--framework must be next, react, expo, or react-native.");
  }
  const currentBrand = Object.keys(deps).find((name) =>
    name.startsWith(`${scope}/brand-`),
  );
  const brand = slugify(
    flags.brand ||
      currentBrand?.slice(`${scope}/brand-`.length) ||
      "client-alpha",
  );
  if (!brand) throw new Error("--brand must contain letters or numbers.");
  const version = flags.version;
  if (!/^(latest|\*|\^?\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?)$/i.test(version)) {
    throw new Error(
      "--version must be latest or a semver version (optionally prefixed with ^).",
    );
  }
  const native = framework === "expo" || framework === "react-native";
  const pm = await resolvePackageManager(pkg, root);
  const currentDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const dryRun = flags.dryRun;

  await ensureNpmrc(root, scope, registry, dryRun);
  await ensureEnvExample(root, dryRun);

  if (flags.forceInstall) {
    const patches = await cleanScopedPatches(root, scope, dryRun);
    if (patches.removedKeys.length) {
      console.log(
        `${dryRun ? "Would remove" : "Removed"} patchedDependencies: ${patches.removedKeys.join(", ")}`,
      );
    }
  }

  if (flags.skipInstall) {
    console.log("Skipping package installation (--skip-install).");
  } else {
    const { runtime, dev } = await listPackagesToInstall({
      scope,
      brand,
      native,
      version,
      currentDeps,
      root,
      forceInstall: flags.forceInstall,
      includeCli: !flags.noCli,
      cliPackageName,
    });
    if (!runtime.length && !dev.length) {
      console.log(
        "Design-system packages already declared and installed; skipping installation.",
      );
    } else {
      const env = await loadInstallEnvironment(root);
      if (!env.NODE_AUTH_TOKEN) {
        console.warn(
          "NODE_AUTH_TOKEN is not set. Private GitHub Packages installs need a token with read:packages.",
        );
      }
      for (const args of buildInstallArgs(pm, runtime, dev)) {
        run(pm, args, dryRun, env);
      }
    }
  }

  const wiring = await ensureAppWiring({
    root,
    scope,
    brand,
    framework,
    native,
    dryRun,
  });
  for (const message of wiring.messages) console.log(message);

  console.log(dryRun ? "Dry run complete." : "Setup complete.");

  if (!dryRun) {
    const problems = await collectDoctorIssues(root, scope, registry);
    if (problems.length) {
      console.log("\nPost-init checks:");
      problems.forEach((problem, i) => console.log(`  ${i + 1}. ${problem}`));
    } else {
      console.log("\nPost-init checks: all integration checks passed.");
    }
    console.log(INIT_OPERATOR_HINT);
  }
}
