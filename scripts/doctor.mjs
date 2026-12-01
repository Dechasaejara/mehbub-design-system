#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { loadConfig } from "./lib/config.mjs";

const { root, scope, productName } = loadConfig();
const checks = [];
const check = (label, ok, detail = "") => checks.push({ label, ok, detail });

check(
  "mehbub.config.json",
  fs.existsSync(path.join(root, "mehbub.config.json")),
);
check("pnpm-lock.yaml", fs.existsSync(path.join(root, "pnpm-lock.yaml")));
check(
  ".npmrc scoped registry",
  fs.existsSync(path.join(root, ".npmrc")) &&
    fs
      .readFileSync(path.join(root, ".npmrc"), "utf8")
      .includes(`${scope}:registry=`),
);

const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"),
);
check(
  "required root scripts",
  [
    "build",
    "test",
    "lint",
    "typecheck",
    "doctor",
    "check:deps",
    "check:stale",
    "validate:packages",
  ].every((name) => pkg.scripts?.[name]),
);

function run(script) {
  const result = spawnSync("node", [path.join(root, "scripts", script)], {
    cwd: root,
    encoding: "utf8",
  });
  return {
    ok: result.status === 0,
    detail:
      (result.stdout || result.stderr || "").trim().split("\n").slice(-1)[0] ??
      "",
  };
}

for (const script of ["check-workspace-deps.mjs", "check-stale-refs.mjs"]) {
  const result = run(script);
  check(script, result.ok, result.detail);
}

const publishable = fs
  .readdirSync(path.join(root, "packages"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(root, "packages", entry.name, "package.json"))
  .filter((file) => fs.existsSync(file))
  .map((file) => JSON.parse(fs.readFileSync(file, "utf8")))
  .filter((item) => !item.private);

for (const item of publishable) {
  check(`${item.name} exports`, Boolean(item.exports), "missing exports map");
  check(
    `${item.name} files`,
    Array.isArray(item.files) && item.files.length > 0,
    "missing files allowlist",
  );
  check(`${item.name} build script`, Boolean(item.scripts?.build));
  check(`${item.name} scope`, String(item.name).startsWith(`${scope}/`));
}

let failed = 0;
console.log(`\n${productName} — monorepo diagnostics\n`);
for (const item of checks) {
  console.log(
    `${item.ok ? "PASS" : "FAIL"}  ${item.label}${!item.ok && item.detail ? ` — ${item.detail}` : ""}`,
  );
  if (!item.ok) failed++;
}
console.log(`\n${checks.length - failed}/${checks.length} checks passed.`);
if (failed) process.exitCode = 1;
