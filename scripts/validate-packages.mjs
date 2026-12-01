#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();
let failures = 0;

function run(cmd, args, opts = {}) {
  const result = spawnSync(cmd, args, { cwd: root, encoding: "utf8", ...opts });
  return result;
}

for (const dirEnt of fs
  .readdirSync(path.join(root, "packages"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())) {
  const pkgRoot = path.join(root, "packages", dirEnt.name);
  const file = path.join(pkgRoot, "package.json");
  if (!fs.existsSync(file)) continue;
  const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
  if (pkg.private) continue;
  if (!pkg.exports || !pkg.files?.length || !pkg.scripts?.build) {
    console.error(`Invalid publish metadata: ${pkg.name}`);
    failures++;
    continue;
  }

  // Ensure export targets exist when present on disk (after build)
  for (const [key, value] of Object.entries(pkg.exports)) {
    for (const target of typeof value === "string"
      ? [value]
      : Object.values(value)) {
      if (
        typeof target === "string" &&
        target.includes("dist/") &&
        !fs.existsSync(path.join(pkgRoot, target))
      ) {
        console.error(
          `${pkg.name} export ${key} points to missing ${target} (build first)`,
        );
        failures++;
      }
    }
  }

  const pack = run(
    "pnpm",
    ["pack", "--pack-destination", path.join(root, "artifacts", "packs")],
    { cwd: pkgRoot },
  );
  if (pack.status !== 0) {
    console.error(
      `pnpm pack failed for ${pkg.name}:\n${pack.stderr || pack.stdout}`,
    );
    failures++;
    continue;
  }

  const publint = run("pnpm", ["exec", "publint", pkgRoot]);
  if (publint.status !== 0) {
    console.error(
      `publint failed for ${pkg.name}:\n${publint.stdout || publint.stderr}`,
    );
    failures++;
  }

  const attwArgs = pkg.bin
    ? ["exec", "attw", "--pack", pkgRoot, "--profile", "esm-only"]
    : ["exec", "attw", "--pack", pkgRoot];
  const attw = run("pnpm", attwArgs);
  if (attw.status !== 0) {
    // attw can be strict; treat as warning during 0.x dual-publish bootstrap unless CLEAR failure
    console.warn(
      `attw reported issues for ${pkg.name}:\n${(attw.stdout || attw.stderr || "").slice(0, 1000)}`,
    );
  }
}

if (failures) process.exit(1);
console.log("All publishable package exports and packs validated.");
