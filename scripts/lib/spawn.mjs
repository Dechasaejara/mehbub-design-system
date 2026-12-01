import { spawnSync } from "node:child_process";

/**
 * @param {string[]} args
 * @param {import("node:child_process").SpawnSyncOptionsWithStringEncoding} [options]
 */
export function spawnPnpm(args, options = {}) {
  const win32 = process.platform === "win32";
  return spawnSync("pnpm", args, {
    encoding: win32 && options.stdio === "inherit" ? undefined : "utf8",
    shell: win32,
    ...options,
  });
}
