#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";
import { loadEnvFile } from "./lib/load-env.mjs";
import { spawnPnpm } from "./lib/spawn.mjs";

const { root, scope, registry } = loadConfig();
const hadTokenInShell = Boolean(process.env.NODE_AUTH_TOKEN);
const envFromFile = loadEnvFile(root);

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
    if (/401|403|Forbidden|ENEEDAUTH/i.test(text)) return "auth failed";
    const line = text
      .split("\n")
      .find((l) => l.trim())
      ?.slice(0, 80);
    return line ? `error: ${line}` : `error (${result.status})`;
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
  else if (remote === "auth failed" || remote.startsWith("error"))
    status = remote;
  else if (remote === local) status = "in sync";
  else status = `local ${local} ≠ registry ${remote}`;

  rows.push({ name: pkg.name, local, registry: remote ?? "—", status });
}

rows.sort((a, b) => a.name.localeCompare(b.name));

console.log(`\n@dechasaejara packages — local vs ${registry}`);
const tokenSource = process.env.NODE_AUTH_TOKEN
  ? hadTokenInShell
    ? "set (shell)"
    : "set (from .env)"
  : fs.existsSync(path.join(root, ".env"))
    ? "missing in .env — check NODE_AUTH_TOKEN= line"
    : "missing — add .env with NODE_AUTH_TOKEN";
console.log("NODE_AUTH_TOKEN:", tokenSource);
if (!process.env.NODE_AUTH_TOKEN) {
  console.log(
    "Tip: put NODE_AUTH_TOKEN=... in .env at repo root (gitignored), then re-run pnpm packages:status",
  );
}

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

const pendingPublish = rows.filter((r) => r.status === "not on registry");
const problems = rows.filter(
  (r) =>
    r.status !== "in sync" &&
    r.status !== "not on registry",
);
const versionDrift = rows.filter((r) => r.status.startsWith("local "));

if (pendingPublish.length) {
  console.log(
    `\n${pendingPublish.length} package(s) not on registry yet (add a Changeset, commit, then pnpm ship):`,
  );
  for (const row of pendingPublish) {
    console.log(`  - ${row.name}@${row.local}`);
  }
}

if (versionDrift.length) {
  console.log(`\n${versionDrift.length} package(s) differ from registry — publish or align versions.`);
}

if (problems.length) {
  console.log(`\n${problems.length} package(s) have registry errors.`);
  for (const row of problems) {
    console.log(`  - ${row.name}: ${row.status}`);
  }
  process.exitCode = 1;
} else if (pendingPublish.length || versionDrift.length) {
  console.log(
    "\nRegistry check OK for published packages; unpublish or drift rows above are informational.",
  );
} else {
  console.log(`\nAll ${rows.length} publishable packages match the registry.`);
}
