#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();

function slugify(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const registryPath = path.join(root, "registry/components.json");
const registry = fs.existsSync(registryPath)
  ? readJson(registryPath)
  : { components: [] };

const packagesDir = path.join(root, "packages");
const packages = fs
  .readdirSync(packagesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const packageJsonPath = path.join(packagesDir, entry.name, "package.json");
    if (!fs.existsSync(packageJsonPath)) return null;
    const pkg = readJson(packageJsonPath);
    if (!pkg.name?.startsWith("@dechasaejara/")) return null;
    if (pkg.private) return null;
    return {
      name: pkg.name,
      version: pkg.version,
      directory: `packages/${entry.name}`,
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name));

const reactPkg = packages.find((pkg) => pkg.name === "@dechasaejara/react");

const components = (registry.components ?? [])
  .filter((component) => (component.platforms ?? []).includes("react"))
  .filter((component) => component.maturity !== "alpha")
  .map((component) => ({
    ...component,
    slug: slugify(component.name),
    package: "@dechasaejara/react",
    packageVersion: reactPkg?.version ?? "0.0.0",
  }));

const payload = {
  schemaVersion: "1.0.0",
  generatedAt: new Date().toISOString(),
  reactVersion: reactPkg?.version ?? "0.0.0",
  componentCount: components.length,
  packageCount: packages.length,
  components,
  packages,
};

const outDir = path.join(root, "apps/dashboard/data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "catalog.json");
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n");
console.log(
  `Wrote dashboard catalog (${components.length} components, ${packages.length} packages) → ${path.relative(root, outPath)}`,
);