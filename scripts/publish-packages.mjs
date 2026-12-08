#!/usr/bin/env node
/**
 * Emergency local publish only.
 * Prefer cloud/PR → main → release.yml once Actions secret NODE_AUTH_TOKEN is set
 * (see docs/CLOUD-DEVELOPMENT.md). Use this script only when CI cannot publish.
 * Requires root `.env` with NODE_AUTH_TOKEN (read:packages + write:packages + repo).
 */
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadConfig } from "./lib/config.mjs";
import { loadEnvFile } from "./lib/load-env.mjs";

const { root } = loadConfig();
loadEnvFile(root);

function run(command, options = {}) {
  execSync(command, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, ...options.env },
  });
}

function git(command) {
  return execSync(`git ${command}`, { cwd: root, encoding: "utf8" }).trim();
}

function hasPendingChangesets() {
  const dir = join(root, ".changeset");
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some(
    (name) => name.endsWith(".md") && name !== "README.md",
  );
}

try {
  if (!process.env.NODE_AUTH_TOKEN) {
    console.error(
      "NODE_AUTH_TOKEN is not set. Add it to repo root `.env` (same PAT as GitHub Actions secret).",
    );
    process.exit(1);
  }

  const dirty = git("status --porcelain");
  if (dirty) {
    console.error(
      "Working tree has uncommitted changes. Commit your work (include Changesets) first.",
    );
    process.exit(1);
  }

  const branch = git("branch --show-current");
  if (branch !== "main") {
    console.error(
      `On branch "${branch}". Checkout main or merge before publish.`,
    );
    process.exit(1);
  }

  if (hasPendingChangesets()) {
    console.log("Applying Changesets (version bump)...");
    run("pnpm version-packages");
  } else {
    console.log(
      "No pending Changesets — publishing current package versions only.",
    );
  }

  run("pnpm build");
  run("pnpm test");
  run("pnpm typecheck");
  run("pnpm release", {
    env: { NODE_AUTH_TOKEN: process.env.NODE_AUTH_TOKEN },
  });

  const after = git("status --porcelain");
  if (after) {
    run("git add -A");
    run('git commit -m "chore: release packages"');
  }

  console.log("Pushing main and tags...");
  run("git push origin main");
  run("git push origin --tags");

  console.log("\nDone. Run `pnpm packages:status` to confirm registry sync.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
