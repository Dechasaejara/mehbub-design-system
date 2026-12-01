#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();
const baselinesDir = path.join(root, "registry", "baselines");
const failures = [];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function listExportsFromIndex(indexPath) {
  if (!fs.existsSync(indexPath)) return [];
  const source = fs.readFileSync(indexPath, "utf8");
  const names = new Set();
  for (const match of source.matchAll(
    /export\s+(?:type\s+)?(?:\{([^}]+)\}|async\s+function|function|const|class|enum)\s*([A-Za-z0-9_]+)?/g,
  )) {
    if (match[1]) {
      for (const part of match[1].split(",")) {
        const name = part
          .trim()
          .split(/\s+as\s+/)
          .pop()
          ?.trim();
        if (name) names.add(name);
      }
    }
    if (match[2]) names.add(match[2]);
  }
  return [...names].sort();
}

ensureDir(baselinesDir);

const reactExports = listExportsFromIndex(
  path.join(root, "packages/react/src/index.ts"),
);
const reactBaselinePath = path.join(baselinesDir, "react.exports.json");
if (!fs.existsSync(reactBaselinePath)) {
  fs.writeFileSync(
    reactBaselinePath,
    JSON.stringify(reactExports, null, 2) + "\n",
  );
  console.log("Created registry/baselines/react.exports.json");
} else {
  const baseline = JSON.parse(fs.readFileSync(reactBaselinePath, "utf8"));
  const missing = baseline.filter((name) => !reactExports.includes(name));
  if (missing.length) {
    failures.push(
      `@dechasaejara/react removed exports without major bump baseline update: ${missing.join(", ")}`,
    );
  }
  // Keep baseline in sync for additions during this platform bootstrap
  fs.writeFileSync(
    reactBaselinePath,
    JSON.stringify(reactExports, null, 2) + "\n",
  );
}

const manifestPath = path.join(
  root,
  "packages/tokens/generated/tokens.manifest.json",
);
const manifestBaseline = path.join(baselinesDir, "tokens.manifest.json");
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (!fs.existsSync(manifestBaseline)) {
    fs.writeFileSync(
      manifestBaseline,
      JSON.stringify(manifest, null, 2) + "\n",
    );
    console.log("Created registry/baselines/tokens.manifest.json");
  } else {
    const baseline = JSON.parse(fs.readFileSync(manifestBaseline, "utf8"));
    const baselineNames = new Set(
      (baseline.tokens ?? baseline).map?.((t) => t.name ?? t) ??
        Object.keys(baseline),
    );
    const currentNames = new Set(
      (manifest.tokens ?? manifest).map?.((t) => t.name ?? t) ??
        Object.keys(manifest),
    );
    for (const name of baselineNames) {
      if (!currentNames.has(name))
        failures.push(`Token removed without major baseline update: ${name}`);
    }
    fs.writeFileSync(
      manifestBaseline,
      JSON.stringify(manifest, null, 2) + "\n",
    );
  }
} else {
  console.log(
    "tokens.manifest.json not generated yet; skipping token surface check.",
  );
}

if (failures.length) {
  console.error(`SemVer surface check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log("SemVer surface checks passed.");
