import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { exists } from "./utils.js";

export type VersionFetcher = (
  name: string,
  registry: string,
  env: NodeJS.ProcessEnv,
) => string | undefined;

export function fetchLatestVersion(
  name: string,
  registry: string,
  env: NodeJS.ProcessEnv,
): string | undefined {
  const result = spawnSync(
    "npm",
    ["view", name, "version", `--registry=${registry}`],
    {
      encoding: "utf8",
      env,
      shell: process.platform === "win32",
    },
  );
  if (result.status !== 0) return undefined;
  const version = (result.stdout || "").trim().split(/\r?\n/).pop()?.trim();
  return version || undefined;
}

export async function readInstalledVersion(
  root: string,
  name: string,
): Promise<string | undefined> {
  const file = join(root, "node_modules", ...name.split("/"), "package.json");
  if (!(await exists(file))) return undefined;
  try {
    const pkg = JSON.parse(await readFile(file, "utf8")) as {
      version?: string;
    };
    return pkg.version;
  } catch {
    return undefined;
  }
}

export function declaredVersion(spec: string | undefined): string | undefined {
  if (!spec) return undefined;
  if (spec === "latest" || spec === "*") return undefined;
  return spec.replace(/^[\^~>=<\s]+/, "").split(" ")[0];
}
