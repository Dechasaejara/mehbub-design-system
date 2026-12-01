import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const configPath = path.join(root, "mehbub.config.json");

export function loadConfig() {
  if (!fs.existsSync(configPath)) {
    throw new Error(
      `Missing ${configPath}. Create mehbub.config.json at the repository root.`,
    );
  }
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  if (!config.scope || !String(config.scope).startsWith("@")) {
    throw new Error(
      'mehbub.config.json "scope" must be an npm scope like "@dechasaejara".',
    );
  }
  if (!config.registry)
    throw new Error('mehbub.config.json "registry" is required.');
  if (!config.repository)
    throw new Error('mehbub.config.json "repository" is required.');
  return {
    root,
    scope: config.scope,
    registry: config.registry,
    repository: config.repository,
    productName: config.productName ?? "Mehbub Design System",
    cssNamespace: config.cssNamespace ?? "agency",
    schemaVersion: config.schemaVersion ?? "1.0.0",
  };
}

export function packageName(shortName, config = loadConfig()) {
  return `${config.scope}/${shortName}`;
}

export function npmrcSnippet(config = loadConfig()) {
  return `${config.scope}:registry=${config.registry}\n//npm.pkg.github.com/:_authToken=\${NODE_AUTH_TOKEN}\n`;
}

export { root };
