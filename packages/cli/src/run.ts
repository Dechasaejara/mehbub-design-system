import { spawnSync } from "node:child_process";

export function run(
  pm: string,
  args: string[],
  dryRun: boolean,
  env: NodeJS.ProcessEnv = process.env,
) {
  console.log(`$ ${pm} ${args.join(" ")}`);
  if (dryRun) return;
  const result = spawnSync(pm, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`${pm} exited with status ${result.status ?? "unknown"}.`);
}
