#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { loadConfig } from "./lib/config.mjs";

const { root, scope } = loadConfig();
const patterns = [
  { id: "@agency/", re: /@agency\//g },
  { id: "@mehubub/", re: /@mehubub\//g },
  { id: "@mehbub/", re: /@mehbub\//g },
  { id: "mehubub.dev", re: /mehubub\.dev/g },
  { id: "AGENCY-DESIGN-SYSTEM", re: /AGENCY-DESIGN-SYSTEM/g },
];

const allowlist = new Set([
  "docs/AUDIT.md",
  "scripts/check-stale-refs.mjs",
  "mehbub.config.json",
]);

function isAllowed(file) {
  if (allowlist.has(file)) return true;
  if (file.startsWith("docs/AUDIT")) return true;
  if (
    file.includes("node_modules/") ||
    file.includes(".turbo/") ||
    file.includes("dist/")
  )
    return true;
  return false;
}

const result = spawnSync(
  "rg",
  [
    "-n",
    "--hidden",
    "-g",
    "!.git",
    "-g",
    "!node_modules",
    "-g",
    "!.turbo",
    "-g",
    "!dist",
    "-g",
    "!.next",
    "-g",
    "!pnpm-lock.yaml",
    "-g",
    "!*.plan.md",
    String.raw`@agency/|@mehubub/|@mehbub/|mehubub\.dev|AGENCY-DESIGN-SYSTEM`,
  ],
  { cwd: root, encoding: "utf8" },
);

const hits = [];
if (result.stdout) {
  for (const line of result.stdout.split("\n").filter(Boolean)) {
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const file = line.slice(0, colon);
    if (isAllowed(file)) continue;
    hits.push(line);
  }
}

if (hits.length) {
  console.error(
    `Found ${hits.length} stale reference(s). Expected scope ${scope}:`,
  );
  for (const hit of hits.slice(0, 50)) console.error(`  ${hit}`);
  if (hits.length > 50) console.error(`  … and ${hits.length - 50} more`);
  process.exit(1);
}

console.log(`No stale scope references found. Active scope: ${scope}`);
