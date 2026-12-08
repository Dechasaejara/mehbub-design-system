#!/usr/bin/env node
/**
 * Validate locally, then land work on origin/main (no PR required).
 *
 * Does NOT publish packages — publishing stays manual:
 *   Actions → Release packages → Run workflow
 *   or: pnpm release:publish (on main, with .env NODE_AUTH_TOKEN=ghp_…)
 */
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();

function run(command) {
  execSync(command, { cwd: root, stdio: "inherit" });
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
  const dirty = git("status --porcelain");
  if (dirty) {
    console.error(
      "Working tree has uncommitted changes. Commit first (include a Changeset when packages change).",
    );
    process.exit(1);
  }

  if (!hasPendingChangesets()) {
    console.log(
      "No pending Changesets. Continuing (add one with `pnpm changeset` before release:publish if packages changed).",
    );
  }

  console.log("Running build, test, and typecheck…");
  run("pnpm build");
  run("pnpm test");
  run("pnpm typecheck");

  const branch = git("branch --show-current");
  run("git fetch origin main");

  if (branch !== "main") {
    console.log(`Integrating ${branch} → main (direct push, no PR)…`);
    run("git checkout main");
    run("git pull --ff-only origin main");
    try {
      run(`git merge --ff-only ${branch}`);
    } catch {
      console.log("Fast-forward not possible; creating a merge commit…");
      run(
        `git merge --no-ff ${branch} -m "merge: integrate ${branch} into main"`,
      );
    }
  } else {
    run("git pull --ff-only origin main");
  }

  console.log(
    "Pushing main. Packages are NOT auto-published — when ready:\n  Actions → Release packages → Run workflow\n  or: pnpm release:publish",
  );
  run("git push origin main");

  if (branch !== "main") {
    try {
      run(`git push origin --delete ${branch}`);
      console.log(`Deleted remote branch ${branch}.`);
    } catch {
      console.log(
        `Could not delete remote branch ${branch} (ok if it was local-only).`,
      );
    }
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
