#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root, scope } = loadConfig();

const layers = {
  tokens: 0,
  themes: 1,
  utils: 2,
  icons: 2,
  react: 3,
  "react-native": 3,
  cli: 2,
};

function layerOf(pkgName) {
  const short = pkgName.replace(`${scope}/`, "");
  if (short.startsWith("brand-")) return 4;
  if (
    short.startsWith("dashboard") ||
    short.startsWith("docs") ||
    short.startsWith("example-")
  )
    return 5;
  if (short in layers) return layers[short];
  return 5;
}

function shortName(pkgName) {
  return pkgName.replace(`${scope}/`, "");
}

const failures = [];
const packages = [];

for (const group of ["packages", "apps", "examples"]) {
  const dir = path.join(root, group);
  if (!fs.existsSync(dir)) continue;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const pkgPath = path.join(dir, entry.name, "package.json");
    if (!fs.existsSync(pkgPath)) continue;
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    packages.push({ dir: path.join(group, entry.name), pkg });
  }
}

const graph = new Map();

for (const { dir, pkg } of packages) {
  if (!pkg.name?.startsWith(`${scope}/`) && !pkg.private) {
    failures.push(`${dir}: package name ${pkg.name} must start with ${scope}/`);
  }
  if (
    pkg.name &&
    !pkg.name.startsWith(`${scope}/`) &&
    pkg.name !== "agency-design-platform"
  ) {
    if (
      pkg.private &&
      (dir.startsWith("apps/") || dir.startsWith("examples/"))
    ) {
      // private apps should still use scoped names in this monorepo
      if (!pkg.name.startsWith(`${scope}/`))
        failures.push(`${dir}: expected scoped private package name`);
    }
  }

  const deps = {
    ...(pkg.dependencies ?? {}),
    ...(pkg.devDependencies ?? {}),
    ...(pkg.peerDependencies ?? {}),
  };
  const workspaceDeps = Object.entries(deps)
    .filter(
      ([name, version]) =>
        name.startsWith(`${scope}/`) || String(version).includes("workspace:"),
    )
    .map(([name]) => name);

  graph.set(
    pkg.name,
    workspaceDeps.filter((name) => name.startsWith(`${scope}/`)),
  );

  const fromLayer = layerOf(pkg.name ?? "");
  const short = shortName(pkg.name ?? "");

  for (const dep of workspaceDeps) {
    if (!dep.startsWith(`${scope}/`)) continue;
    const toLayer = layerOf(dep);
    const depShort = shortName(dep);

    if (short === "react" && depShort === "react-native") {
      failures.push(`${pkg.name} must not depend on ${dep}`);
    }
    if (short === "react-native" && depShort === "react") {
      // peer react is fine; package dependency on @scope/react is not
      failures.push(`${pkg.name} must not depend on ${dep}`);
    }
    if (
      short.startsWith("brand-") &&
      (depShort === "react" || depShort === "react-native")
    ) {
      failures.push(
        `${pkg.name} brand package must not depend on UI package ${dep}`,
      );
    }
    if (
      short === "cli" &&
      ["react", "react-native", "dashboard", "docs"].includes(depShort)
    ) {
      failures.push(`${pkg.name} must not depend on ${dep}`);
    }
    if (toLayer > fromLayer) {
      failures.push(
        `${pkg.name} (layer ${fromLayer}) depends upward on ${dep} (layer ${toLayer})`,
      );
    }
    if (
      dep.startsWith(`${scope}/`) &&
      !String(deps[dep]).startsWith("workspace:") &&
      dir.startsWith("packages/")
    ) {
      // allow peer-style ranges only for non-workspace externals; internal should be workspace:*
      if (
        Object.prototype.hasOwnProperty.call(pkg.dependencies ?? {}, dep) ||
        Object.prototype.hasOwnProperty.call(pkg.devDependencies ?? {}, dep)
      ) {
        if (!String(deps[dep]).includes("workspace:")) {
          failures.push(
            `${pkg.name} should use workspace:* for internal dependency ${dep}`,
          );
        }
      }
    }
  }
}

// cycle detection
const visiting = new Set();
const visited = new Set();
function visit(node, stack = []) {
  if (visiting.has(node)) {
    failures.push(
      `Dependency cycle detected: ${[...stack, node].join(" -> ")}`,
    );
    return;
  }
  if (visited.has(node)) return;
  visiting.add(node);
  for (const next of graph.get(node) ?? []) visit(next, [...stack, node]);
  visiting.delete(node);
  visited.add(node);
}
for (const node of graph.keys()) visit(node);

if (failures.length) {
  console.error(`Workspace dependency check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `Workspace dependency boundaries OK for ${packages.length} packages (scope ${scope}).`,
);
