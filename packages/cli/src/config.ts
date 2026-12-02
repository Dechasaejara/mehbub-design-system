import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type CliConfig = {
  scope: string;
  registry: string;
  packageMetadata: { version: string; name: string };
  packageRoot: string;
};

export async function loadCliConfig(
  importMetaUrl: string,
): Promise<CliConfig> {
  const here = dirname(fileURLToPath(importMetaUrl));
  const packageRoot = resolve(here, "..");
  const packageMetadata = JSON.parse(
    await readFile(join(packageRoot, "package.json"), "utf8"),
  ) as { version: string; name: string };

  let scope = "@dechasaejara";
  let registry = "https://npm.pkg.github.com";
  try {
    const config = JSON.parse(
      await readFile(resolve(packageRoot, "../../mehbub.config.json"), "utf8"),
    ) as { scope?: string; registry?: string };
    scope = config.scope ?? scope;
    registry = config.registry ?? registry;
  } catch {
    // published package may not ship mehbub.config.json
  }

  return { scope, registry, packageMetadata, packageRoot };
}