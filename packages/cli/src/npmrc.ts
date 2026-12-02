import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { exists } from "./utils.js";

function normalizeAuthLine(npmrc: string): string {
  return npmrc
    .replace(
      /\/\/npm\.pkg\.github\.com\/:_authToken=\$\{GITHUB_TOKEN\}/g,
      "//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}",
    )
    .replace(
      /\/\/npm\.pkg\.github\.com\/:_authToken=\$\{github_token\}/gi,
      "//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}",
    );
}

export async function ensureNpmrc(
  root: string,
  scope: string,
  registry: string,
  dryRun: boolean,
): Promise<boolean> {
  const npmrcPath = join(root, ".npmrc");
  const registryLine = `${scope}:registry=${registry}`;
  const authLine = "//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}";
  const npmrcExists = await exists(npmrcPath);
  const onDisk = npmrcExists ? await readFile(npmrcPath, "utf8") : "";
  let content = normalizeAuthLine(onDisk);
  const additions = [
    !content.includes(registryLine) ? registryLine : "",
    !content.includes("//npm.pkg.github.com/:_authToken=") ? authLine : "",
  ].filter(Boolean);
  if (additions.length) {
    content = `${content.trimEnd()}${content.trim() ? "\n" : ""}${additions.join("\n")}\n`;
  }
  const changed = content !== onDisk;
  if (changed && !dryRun) {
    await writeFile(npmrcPath, content);
    console.log(
      `${npmrcExists ? (onDisk === normalizeAuthLine(onDisk) ? "Updated" : "Migrated") : "Created"} .npmrc`,
    );
  }
  return changed;
}
