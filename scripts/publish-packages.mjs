#!/usr/bin/env node
/**
 * @deprecated Use `pnpm release:publish` (scripts/release-publish.mjs).
 * Kept as a thin wrapper for older docs/scripts.
 */
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const result = spawnSync(process.execPath, [join(dir, "release-publish.mjs")], {
  stdio: "inherit",
});
process.exit(result.status ?? 1);
