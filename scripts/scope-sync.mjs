#!/usr/bin/env node
/**
 * Rewrites package scopes after mehbub.config.json.scope changes.
 * Dry-run by default; pass --write to apply.
 */
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const write = process.argv.includes("--write");
const { root, scope, registry } = loadConfig();
const previousScopes = ["@dechasaejara", "@mehbub", "@agency", "@mehubub"];
const targets = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      [
        "node_modules",
        ".git",
        ".turbo",
        "dist",
        ".next",
        "coverage",
        "storybook-static",
      ].includes(entry.name)
    )
      continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (
      /\.(json|ts|tsx|js|mjs|md|yml|yaml|css|npmrc)$/.test(entry.name) ||
      entry.name === ".npmrc"
    )
      targets.push(full);
  }
}

walk(root);
let changes = 0;
for (const file of targets) {
  if (file.endsWith("mehbub.config.json") || file.includes("scope-sync.mjs"))
    continue;
  let content = fs.readFileSync(file, "utf8");
  const original = content;
  for (const prev of previousScopes) {
    if (prev === scope) continue;
    content = content.split(prev).join(scope);
  }
  if (file.endsWith(".npmrc")) {
    content = `${scope}:registry=${registry}\n//npm.pkg.github.com/:_authToken=\${NODE_AUTH_TOKEN}\n`;
  }
  if (content !== original) {
    changes++;
    console.log(
      `${write ? "Updated" : "Would update"} ${path.relative(root, file)}`,
    );
    if (write) fs.writeFileSync(file, content);
  }
}
console.log(
  write
    ? `Applied ${changes} file updates for scope ${scope}.`
    : `Dry run: ${changes} files would change. Re-run with --write to apply.`,
);
