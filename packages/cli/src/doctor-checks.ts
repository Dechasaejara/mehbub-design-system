import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { loadInstallEnvironment } from "./env.js";
import { ensureNpmrc } from "./npmrc.js";
import { cleanScopedPatches, listScopedPatchKeys } from "./patches.js";
import { exists, slugify } from "./utils.js";
import {
  fetchLatestVersion,
  readInstalledVersion,
  type VersionFetcher,
} from "./versions.js";
import { ensureAppWiring } from "./wiring.js";

export type DoctorIssue = {
  id: string;
  message: string;
  fixable?: boolean;
};

export async function collectDoctorIssues(
  root: string,
  scope: string,
  registry: string,
  opts: { fetchLatest?: VersionFetcher } = {},
): Promise<string[]> {
  const detailed = await collectDoctorIssueDetails(root, scope, registry, opts);
  return detailed.map((item) => item.message);
}

export async function collectDoctorIssueDetails(
  root: string,
  scope: string,
  registry: string,
  opts: { fetchLatest?: VersionFetcher } = {},
): Promise<DoctorIssue[]> {
  const problems: DoctorIssue[] = [];
  let pkg: Record<string, any> = {};
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    problems.push({
      id: "package-json",
      message:
        "No readable package.json found. Run this from the project root.",
    });
    return problems;
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const names = Object.keys(deps ?? {});
  const web = names.includes(`${scope}/react`);
  const native = names.includes(`${scope}/react-native`);
  if (!web && !native) {
    problems.push({
      id: "missing-ui",
      message: `Install ${scope}/react or ${scope}/react-native with agency init or agency update.`,
      fixable: false,
    });
  }
  if (web) {
    const cssFiles = [
      "src/index.css",
      "src/app/globals.css",
      "app/globals.css",
      "src/mehbub.css",
    ];
    let found = false;
    for (const file of cssFiles) {
      if (
        (await exists(join(root, file))) &&
        (await readFile(join(root, file), "utf8")).includes(
          `${scope}/react/styles.css`,
        )
      ) {
        found = true;
      }
    }
    if (!found) {
      problems.push({
        id: "missing-css",
        message: `Import ${scope}/react/styles.css in your global stylesheet (single bundle; no per-feature CSS).`,
        fixable: true,
      });
    }
  }
  if (!(await exists(join(root, ".npmrc")))) {
    problems.push({
      id: "missing-npmrc",
      message: `No .npmrc found. Configure the ${scope} GitHub Packages registry.`,
      fixable: true,
    });
  } else {
    const npmrc = await readFile(join(root, ".npmrc"), "utf8");
    if (!npmrc.includes(`${scope}:registry=`)) {
      problems.push({
        id: "npmrc-registry",
        message: `Add ${scope}:registry=${registry} to .npmrc.`,
        fixable: true,
      });
    }
    if (npmrc.includes("${GITHUB_TOKEN}")) {
      problems.push({
        id: "npmrc-github-token",
        message:
          "Use NODE_AUTH_TOKEN in .npmrc (not GITHUB_TOKEN) for GitHub Packages.",
        fixable: true,
      });
    }
  }

  const env = await loadInstallEnvironment(root);
  if (!env.NODE_AUTH_TOKEN) {
    problems.push({
      id: "missing-token",
      message:
        "NODE_AUTH_TOKEN is not set in the environment or .env.local/.env.",
      fixable: false,
    });
  }

  const patchKeys = await listScopedPatchKeys(root, scope);
  if (patchKeys.length) {
    problems.push({
      id: "stale-patches",
      message: `Stale pnpm patchedDependencies for ${scope}/*: ${patchKeys.join(", ")}. These block upgrades (ERR_PNPM_UNUSED_PATCH). Run agency update or agency doctor --fix.`,
      fixable: true,
    });
  }

  const fetchLatest = opts.fetchLatest ?? fetchLatestVersion;
  if (env.NODE_AUTH_TOKEN) {
    for (const name of names.filter((item) => item.startsWith(`${scope}/`))) {
      const installed = await readInstalledVersion(root, name);
      const latest = fetchLatest(name, registry, env);
      if (installed && latest && installed !== latest) {
        problems.push({
          id: `version-lag:${name}`,
          message: `${name} is ${installed}; latest on registry is ${latest}. Run agency update.`,
          fixable: false,
        });
      }
    }
  }

  for (const name of names.filter((item) => item.startsWith(`${scope}/`))) {
    const peerFile = join(
      root,
      "node_modules",
      ...name.split("/"),
      "package.json",
    );
    if (!(await exists(peerFile))) continue;
    const peerPkg = JSON.parse(await readFile(peerFile, "utf8")) as {
      peerDependencies?: Record<string, string>;
    };
    for (const [peer, range] of Object.entries(
      peerPkg.peerDependencies ?? {},
    )) {
      if (!deps[peer]) {
        problems.push({
          id: `peer:${peer}`,
          message: `Missing peer dependency ${peer} (required by ${name}: ${range}).`,
          fixable: false,
        });
      }
    }
  }

  try {
    const pkgSource = await readFile(join(root, "package.json"), "utf8");
    if (pkgSource.includes(`${scope}/react/experimental`)) {
      problems.push({
        id: "experimental",
        message: `Project references ${scope}/react/experimental. Alpha APIs may change without notice.`,
        fixable: false,
      });
    }
  } catch {
    // ignore
  }

  return problems;
}

export async function applyDoctorFixes(
  root: string,
  scope: string,
  registry: string,
  issues: DoctorIssue[],
): Promise<string[]> {
  const actions: string[] = [];
  const ids = new Set(issues.filter((i) => i.fixable).map((i) => i.id));

  if (
    ids.has("missing-npmrc") ||
    ids.has("npmrc-registry") ||
    ids.has("npmrc-github-token")
  ) {
    await ensureNpmrc(root, scope, registry, false);
    actions.push("Ensured .npmrc uses NODE_AUTH_TOKEN and scoped registry.");
  }

  if (ids.has("stale-patches")) {
    const cleaned = await cleanScopedPatches(root, scope, false);
    actions.push(
      cleaned.removedKeys.length
        ? `Removed patchedDependencies: ${cleaned.removedKeys.join(", ")}`
        : "Cleared scoped patch metadata.",
    );
  }

  if (ids.has("missing-css")) {
    let pkg: Record<string, any> = {};
    try {
      pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
    } catch {
      return actions;
    }
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const framework = deps.expo
      ? "expo"
      : deps["react-native"]
        ? "react-native"
        : deps.next
          ? "next"
          : "react";
    const currentBrand = Object.keys(deps).find((name) =>
      name.startsWith(`${scope}/brand-`),
    );
    const brand = slugify(
      currentBrand?.slice(`${scope}/brand-`.length) || "client-alpha",
    );
    const wiring = await ensureAppWiring({
      root,
      scope,
      brand,
      framework,
      native: framework === "expo" || framework === "react-native",
      dryRun: false,
    });
    actions.push(...wiring.messages);
  }

  return actions;
}

export const INIT_OPERATOR_HINT = `Upgrade path: pnpm exec agency update && agency doctor. For raw npm/pnpm registry commands, export NODE_AUTH_TOKEN in your shell (.npmrc substitution needs it in the child env).`;
