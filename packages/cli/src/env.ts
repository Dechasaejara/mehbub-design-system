import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { exists } from "./utils.js";

const ENV_EXAMPLE = `# GitHub Packages — classic PAT: read:packages + repo (write:packages to publish)
NODE_AUTH_TOKEN=
`;

function parseTokenFromEnvFile(contents: string): string | undefined {
  for (const key of ["NODE_AUTH_TOKEN", "GITHUB_TOKEN"]) {
    const match = contents.match(
      new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=\\s*(.*?)\\s*$`, "m"),
    );
    if (!match) continue;
    const token = match[1].replace(/^(['"])(.*)\1$/, "$2").trim();
    if (token && !token.startsWith("$")) return token;
  }
  return undefined;
}

export async function loadInstallEnvironment(
  root: string,
): Promise<NodeJS.ProcessEnv> {
  if (process.env.NODE_AUTH_TOKEN) return process.env;
  for (const file of [".env.local", ".env"]) {
    const path = join(root, file);
    if (!(await exists(path))) continue;
    const contents = await readFile(path, "utf8");
    const token = parseTokenFromEnvFile(contents);
    if (!token) continue;
    console.log(
      `Using NODE_AUTH_TOKEN from ${file} for package installation (value hidden).`,
    );
    return { ...process.env, NODE_AUTH_TOKEN: token };
  }
  return process.env;
}

export async function ensureEnvExample(
  root: string,
  dryRun: boolean,
): Promise<boolean> {
  const path = join(root, ".env.example");
  if (await exists(path)) return false;
  if (!dryRun) await writeFile(path, ENV_EXAMPLE);
  console.log(`${dryRun ? "Would create" : "Created"} .env.example`);
  return true;
}
