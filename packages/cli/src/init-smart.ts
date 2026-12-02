import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  collectDoctorIssues,
  INIT_OPERATOR_HINT,
} from "./doctor-checks.js";
import { ensureEnvExample, loadInstallEnvironment } from "./env.js";
import {
  buildInstallArgs,
  listPackagesToInstall,
  resolvePackageManager,
} from "./install.js";
import {
  exampleNextRootLayout,
  isSafeLayoutForPatch,
  updateNextLayout,
} from "./layout.js";
import { ensureNpmrc } from "./npmrc.js";
import { run } from "./run.js";
import { exists, slugify, title, updateCssImport } from "./utils.js";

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

  const brandName = brand.replace(/^client-/, "");
  const themeName = `Client${title(brandName)}${native ? "Native" : ""}Theme`;
  const uiPackage = native ? `${scope}/react-native` : `${scope}/react`;
  const provider = native
    ? `import React from "react";\nimport { AgencyNativeProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}/native";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyNativeProvider theme={${themeName}}>{children}</AgencyNativeProvider>;\n}\n`
    : `${framework === "next" ? '"use client";\n\n' : ""}import React from "react";\nimport { AgencyProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyProvider theme={${themeName}}>{children}</AgencyProvider>;\n}\n`;
  const appDir = (await exists(join(root, "src/app"))) ? "src/app" : "app";
  const providerPath =
    framework === "next"
      ? join(appDir, "providers.tsx")
      : join("src", "theme", "AgencyProvider.tsx");
  if (!(await exists(join(root, providerPath)))) {
    if (!dryRun) {
      await mkdir(dirname(join(root, providerPath)), { recursive: true });
      await writeFile(join(root, providerPath), provider);
    }
    console.log(`${dryRun ? "Would create" : "Created"} ${providerPath}`);
  } else console.log(`Preserved ${providerPath}`);

  let layoutNotice = "";
  if (!native) {
    const cssPath =
      framework === "next"
        ? join(appDir, "globals.css")
        : (await exists(join(root, "src/index.css")))
          ? "src/index.css"
          : "src/mehbub.css";
    const cssImport = `@import "${scope}/react/styles.css";\n`;
    if (await exists(join(root, cssPath))) {
      const current = await readFile(join(root, cssPath), "utf8");
      const updated = updateCssImport(current, cssImport);
      if (updated !== current) {
        if (!dryRun) await writeFile(join(root, cssPath), updated);
        console.log(`${dryRun ? "Would update" : "Updated"} ${cssPath}`);
      }
    } else if (!dryRun) {
      await mkdir(dirname(join(root, cssPath)), { recursive: true });
      await writeFile(join(root, cssPath), cssImport);
      console.log(`Created ${cssPath}`);
    }
    if (framework === "next") {
      const layoutPath = join(appDir, "layout.tsx");
      if (await exists(join(root, layoutPath))) {
        const current = await readFile(join(root, layoutPath), "utf8");
        if (!isSafeLayoutForPatch(current)) {
          const examplePath = join(appDir, "layout.mehbub.example.tsx");
          if (!dryRun) {
            await writeFile(join(root, examplePath), exampleNextRootLayout());
          }
          layoutNotice = `Non-standard ${layoutPath}. See layout.mehbub.example.tsx and merge AppProviders manually`;
          console.log(
            `${dryRun ? "Would create" : "Created"} ${examplePath} (layout left unchanged)`,
          );
        } else {
          const updated = updateNextLayout(current);
          layoutNotice = updated.reason;
          if (updated.changed) {
            if (!dryRun)
              await writeFile(join(root, layoutPath), updated.source);
            console.log(`${dryRun ? "Would update" : "Updated"} ${layoutPath}`);
          }
        }
      } else {
        layoutNotice = `No ${layoutPath} found; wrap the root layout children with AppProviders manually.`;
      }
    }
  }

  console.log(
    dryRun
      ? "Dry run complete."
      : `Setup complete.${layoutNotice ? ` ${layoutNotice}.` : ""}`,
  );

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