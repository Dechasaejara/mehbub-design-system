#!/usr/bin/env node
/**
 * Manual package release (local or after CI is green on main).
 *
 * Preferred path after work is on main: push/merge with pending Changesets
 * (release.yml auto-runs). workflow_dispatch remains a manual trigger.
 *
 * Local mirror of that gate (run on main after pnpm ship):
 *   validate NODE_AUTH_TOKEN → build → test → typecheck → version → publish → push
 *
 * Requires root `.env` with NODE_AUTH_TOKEN (ghp_… or github_pat_…;
 * scopes: read:packages, write:packages, repo).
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

function normalizeToken(raw) {
  return String(raw ?? "")
    .replace(/\r|\n/g, "")
    .trim();
}

function assertPublishToken() {
  let token = normalizeToken(process.env.NODE_AUTH_TOKEN);
  if (!token) {
    console.error(
      "NODE_AUTH_TOKEN is not set. Add a classic PAT (ghp_…) to repo root `.env`.",
    );
    console.error("Scopes: read:packages, write:packages, repo.");
    process.exit(1);
  }
  if (token.includes("=")) {
    console.error(
      "NODE_AUTH_TOKEN looks like KEY=value. Use only the token (ghp_…), not NODE_AUTH_TOKEN=ghp_….",
    );
    process.exit(1);
  }
  if (!token.startsWith("ghp_") && !token.startsWith("github_pat_")) {
    console.error(
      `NODE_AUTH_TOKEN prefix '${token.slice(0, 4)}' is not a valid GitHub Packages PAT.`,
    );
    console.error("Expected ghp_… (classic) or github_pat_… (fine-grained).");
    process.exit(1);
  }
  process.env.NODE_AUTH_TOKEN = token;
}

try {
  assertPublishToken();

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
      `On branch "${branch}". Checkout main (after merging the release PR) before release:publish.`,
    );
    process.exit(1);
  }

  console.log("Running build, test, and typecheck…");
  run("pnpm build");
  run("pnpm test");
  run("pnpm typecheck");

  if (hasPendingChangesets()) {
    console.log("Applying Changesets (version bump)…");
    run("pnpm version-packages");
    console.log("Rebuilding after version bump…");
    run("pnpm build");
    run("pnpm test");
    run("pnpm typecheck");
  } else {
    console.log(
      "No pending Changesets — publishing current package versions only.",
    );
  }

  console.log("Publishing to GitHub Packages…");
  run("pnpm release", {
    env: { NODE_AUTH_TOKEN: process.env.NODE_AUTH_TOKEN },
  });

  const after = git("status --porcelain");
  if (after) {
    run("git add -A");
    run('git commit -m "chore: release packages"');
  }

  console.log("Pushing main and tags…");
  run("git push origin main");
  run("git push origin --tags");

  console.log("\nDone. Run `pnpm packages:status` to confirm registry sync.");
  console.log(
    "Tip: preferred path is push/merge to main with pending Changesets (auto Release packages).",
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
