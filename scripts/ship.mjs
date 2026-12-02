#!/usr/bin/env node
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();

function run(command) {
  execSync(command, { cwd: root, stdio: "inherit" });
}

function hasPendingChangesets() {
  const dir = join(root, ".changeset");
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some(
    (name) => name.endsWith(".md") && name !== "README.md",
  );
}

function git(command) {
  return execSync(`git ${command}`, { cwd: root, encoding: "utf8" }).trim();
}

try {
  const dirty = git("status --porcelain");
  if (dirty) {
    console.error(
      "Working tree has uncommitted changes. Commit (with a Changeset) before running ship.",
    );
    process.exit(1);
  }

  if (!hasPendingChangesets()) {
    console.error(
      "No pending Changesets found. Add one with: pnpm changeset",
    );
    process.exit(1);
  }

  run("pnpm build");
  run("pnpm test");
  run("pnpm typecheck");

  const branch = git("branch --show-current");
  if (branch !== "main") {
    console.log(`Pushing ${branch} only. Merge to main for automatic publish.`);
    run(`git push -u origin ${branch}`);
    process.exit(0);
  }

  console.log(
    "Pushing main. The release workflow will bump versions, publish @dechasaejara/*, and push chore: release packages.",
  );
  run("git push origin main");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}