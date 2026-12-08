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

/**
 * Resolve NODE_AUTH_TOKEN for package-manager children (.npmrc ${NODE_AUTH_TOKEN}).
 * Prefers process.env, then .env.local / .env. Maps GITHUB_TOKEN → NODE_AUTH_TOKEN.
 */
export async function loadInstallEnvironment(
  root: string,
): Promise<NodeJS.ProcessEnv> {
  let token = process.env.NODE_AUTH_TOKEN?.trim() || undefined;
  if (!token && process.env.GITHUB_TOKEN?.trim()) {
    token = process.env.GITHUB_TOKEN.trim();
  }
  if (!token) {
    for (const file of [".env.local", ".env"]) {
      const path = join(root, file);
      if (!(await exists(path))) continue;
      const contents = await readFile(path, "utf8");
      const fromFile = parseTokenFromEnvFile(contents);
      if (!fromFile) continue;
      token = fromFile;
      console.log(
        `Using NODE_AUTH_TOKEN from ${file} for package installation (value hidden).`,
      );
      break;
    }
  }
  if (!token) return { ...process.env };
  return { ...process.env, NODE_AUTH_TOKEN: token };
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
