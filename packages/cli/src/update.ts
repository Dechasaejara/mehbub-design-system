import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { collectDoctorIssues, INIT_OPERATOR_HINT } from "./doctor-checks.js";
import { ensureEnvExample, loadInstallEnvironment } from "./env.js";
import {
  buildInstallArgs,
  listLatestUpgradeSpecs,
  resolvePackageManager,
} from "./install.js";
import { ensureNpmrc } from "./npmrc.js";
import { cleanScopedPatches } from "./patches.js";
import { run } from "./run.js";
import { slugify } from "./utils.js";
import { ensureAppWiring } from "./wiring.js";

export type UpdateFlags = {
  brand: string;
  dryRun: boolean;
  skipInstall: boolean;
  noCli: boolean;
  framework: string;
};

export async function runUpdate(
  root: string,
  scope: string,
  registry: string,
  cliPackageName: string,
  flags: UpdateFlags,
) {
  let pkg: Record<string, any>;
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    throw new Error(
      "Run `agency update` from your app root; no readable package.json was found.",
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
  const native = framework === "expo" || framework === "react-native";
  const pm = await resolvePackageManager(pkg, root);
  const dryRun = flags.dryRun;

  await ensureNpmrc(root, scope, registry, dryRun);
  await ensureEnvExample(root, dryRun);

  console.log("Cleaning stale design-system patches (if any)…");
  const patches = await cleanScopedPatches(root, scope, dryRun);
  if (patches.removedKeys.length) {
    console.log(
      `${dryRun ? "Would remove" : "Removed"} patchedDependencies: ${patches.removedKeys.join(", ")}`,
    );
  } else {
    console.log("No scoped pnpm patches to remove.");
  }

  // Reload package.json after patch cleanup
  pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  const currentDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const extraBrands = Object.keys(currentDeps)
    .filter((name) => name.startsWith(`${scope}/brand-`))
    .map((name) => name.slice(`${scope}/`.length));

  if (flags.skipInstall) {
    console.log("Skipping package installation (--skip-install).");
  } else {
    const env = await loadInstallEnvironment(root);
    if (!env.NODE_AUTH_TOKEN) {
      throw new Error(
        "NODE_AUTH_TOKEN is not set. Add it to .env / .env.local (classic PAT: read:packages) before agency update.",
      );
    }
    const { runtime, dev } = listLatestUpgradeSpecs({
      scope,
      brand,
      native,
      includeCli: !flags.noCli,
      cliPackageName,
      extraBrands,
    });
    console.log(
      "Installing each @dechasaejara package at its own @latest (not a shared semver)…",
    );
    for (const args of buildInstallArgs(pm, runtime, dev)) {
      run(pm, args, dryRun, env);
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

  console.log(
    dryRun
      ? "Dry run complete."
      : "Update complete. Run `agency doctor` to verify.",
  );

  if (!dryRun) {
    const problems = await collectDoctorIssues(root, scope, registry);
    if (problems.length) {
      console.log("\nPost-update checks:");
      problems.forEach((problem, i) => console.log(`  ${i + 1}. ${problem}`));
    } else {
      console.log("\nPost-update checks: all integration checks passed.");
    }
    console.log(INIT_OPERATOR_HINT);
  }
}
