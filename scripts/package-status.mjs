#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";
import { spawnPnpm } from "./lib/spawn.mjs";

const { root, scope, registry } = loadConfig();

function registryVersion(name) {
  const result = spawnPnpm([
    "exec",
    "npm",
    "view",
    name,
    "version",
    "--registry",
    registry,
  ]);
  const text = (result.stdout || result.stderr || "").trim();
  if (result.status !== 0) {
    if (/E404|404 Not Found|not found/i.test(text)) return null;
    return `error (${result.status})`;
  }
  return text.split("\n").pop()?.trim() || null;
}

const rows = [];
for (const entry of fs.readdirSync(path.join(root, "packages"), {
  withFileTypes: true,
})) {
  if (!entry.isDirectory()) continue;
  const manifestPath = path.join(root, "packages", entry.name, "package.json");
  if (!fs.existsSync(manifestPath)) continue;
  const pkg = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (pkg.private) continue;
  if (!String(pkg.name).startsWith(`${scope}/`)) continue;

  const local = pkg.version;
  const remote = registryVersion(pkg.name);
  let status;
  if (remote == null) status = "not on registry";
  else if (remote.startsWith("error")) status = remote;
  else if (remote === local) status = "in sync";
  else status = `local ${local} ≠ registry ${remote}`;

  rows.push({ name: pkg.name, local, registry: remote ?? "—", status });
}

rows.sort((a, b) => a.name.localeCompare(b.name));

console.log(`\n@dechasaejara packages — local vs ${registry}`);
console.log(
  "NODE_AUTH_TOKEN:",
  process.env.NODE_AUTH_TOKEN ? "set" : "missing (registry may 403)\n",
);
if (!process.env.NODE_AUTH_TOKEN) console.log();

const pad = (n, w) => String(n).padEnd(w);
const wName = Math.max(36, ...rows.map((r) => r.name.length));
const wLocal = Math.max(8, ...rows.map((r) => r.local.length));
const wReg = Math.max(12, ...rows.map((r) => String(r.registry).length));

console.log(
  `${pad("Package", wName)}  ${pad("Local", wLocal)}  ${pad("Registry", wReg)}  Status`,
);
console.log(`${"-".repeat(wName + wLocal + wReg + 14)}`);
for (const row of rows) {
  console.log(
    `${pad(row.name, wName)}  ${pad(row.local, wLocal)}  ${pad(row.registry, wReg)}  ${row.status}`,
  );
}

const unsynced = rows.filter((r) => r.status !== "in sync");
if (unsynced.length) {
  console.log(`\n${unsynced.length} package(s) need attention.`);
  process.exitCode = 1;
} else {
  console.log(`\nAll ${rows.length} publishable packages match the registry.`);
}