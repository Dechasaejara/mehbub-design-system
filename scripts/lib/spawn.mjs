import { spawnSync } from "node:child_process";

/** Resolve pnpm for Node spawn on Windows (pnpm is a .cmd shim). */
export function pnpmExecutable() {
  return process.platform === "win32" ? "pnpm.cmd" : "pnpm";
}

/**
 * @param {string[]} args
 * @param {import("node:child_process").SpawnSyncOptionsWithStringEncoding} [options]
 */
export function spawnPnpm(args, options = {}) {
  return spawnSync(pnpmExecutable(), args, {
    encoding: "utf8",
    ...options,
  });
}