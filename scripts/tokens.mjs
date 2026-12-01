#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { loadConfig, root } from "./lib/config.mjs";
import {
  isLegacyBrandTokens,
  legacyBrandToDtcgOverrides,
} from "./tokens-migrate.mjs";

const mode = process.argv[2] ?? "build";
const config = loadConfig();
const tokensPackage = path.join(root, "packages/tokens");
const tokensDir = path.join(tokensPackage, "src/tokens");
const issues = [];

function compileTokensPackage() {
  const result = spawnSync(
    "pnpm",
    ["exec", "tsc", "-p", path.join(tokensPackage, "tsconfig.esm.json")],
    {
      cwd: root,
      stdio: "inherit",
    },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}

async function loadResolver() {
  compileTokensPackage();
  const resolveUrl = path.join(tokensPackage, "dist/esm/resolve.js");
  return import(pathToFileURL(resolveUrl).href);
}

function pathToFileURL(filePath) {
  let pathName = path.resolve(filePath).replace(/\\/g, "/");
  if (pathName[0] !== "/") pathName = `/${pathName}`;
  return new URL(`file://${pathName}`);
}

function listBrandTokenFiles() {
  return fs
    .readdirSync(path.join(root, "packages"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("brand-"))
    .map((entry) =>
      path.join(root, "packages", entry.name, "brand.tokens.json"),
    )
    .filter((file) => fs.existsSync(file));
}

function readBrandDescriptor(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  if (data.format === "dtcg-overrides") {
    return {
      file,
      name: data.name ?? path.basename(path.dirname(file)),
      overrides: data.overrides ?? {},
    };
  }
  if (isLegacyBrandTokens(data)) {
    const converted = legacyBrandToDtcgOverrides(data);
    return {
      file,
      name: converted.name,
      overrides: converted.overrides,
      legacy: true,
    };
  }
  issues.push(
    `${path.relative(root, file)}: unsupported brand.tokens.json format`,
  );
  return null;
}

function validateBrandOverrides(overrides, file) {
  const relative = path.relative(root, file);
  if (!overrides || typeof overrides !== "object") {
    issues.push(`${relative}: overrides must be an object`);
    return;
  }
  for (const tier of ["primitive", "semantic", "component"]) {
    if (
      overrides[tier] !== undefined &&
      (typeof overrides[tier] !== "object" || Array.isArray(overrides[tier]))
    ) {
      issues.push(`${relative}: overrides.${tier} must be an object`);
    }
  }
}

async function run() {
  const { loadTokenTrees, applyOverrides, resolveTokens, buildArtifacts } =
    await loadResolver();

  const baseTrees = loadTokenTrees(tokensDir);
  const baseResult = resolveTokens(baseTrees);
  if (baseResult.errors.length) {
    console.error("Base token resolution failed:");
    for (const error of baseResult.errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log(
    `Resolved core tokens (${baseResult.tokens.size} leaves, ${baseResult.deprecations.length} deprecations).`,
  );

  const brands = listBrandTokenFiles();
  if (!brands.length)
    issues.push("No packages/brand-*/brand.tokens.json files found.");

  const parsed = brands
    .map((file) => readBrandDescriptor(file))
    .filter(Boolean);
  for (const brand of parsed) {
    validateBrandOverrides(brand.overrides, brand.file);
    const merged = applyOverrides(baseTrees, brand.overrides);
    const brandResult = resolveTokens(merged);
    if (brandResult.errors.length) {
      for (const error of brandResult.errors) {
        issues.push(`${path.relative(root, brand.file)}: ${error}`);
      }
    }
  }

  if (issues.length) {
    console.error(
      `Token validation failed (${issues.length} issue${issues.length === 1 ? "" : "s"}):`,
    );
    for (const issue of issues) console.error(`  - ${issue}`);
    process.exit(1);
  }

  console.log(
    `Validated ${parsed.length} brand token file${parsed.length === 1 ? "" : "s"}.`,
  );
  if (mode === "validate" || mode === "--check") process.exit(0);
  if (mode !== "build") {
    console.error("Usage: node scripts/tokens.mjs [validate|build]");
    process.exit(1);
  }

  const baseOutput = path.join(tokensPackage, "generated");
  const built = buildArtifacts(baseTrees, baseOutput, {
    namespace: config.cssNamespace,
    name: config.scope.replace(/^@/, ""),
    schemaVersion: config.schemaVersion,
  });
  if (built.errors.length) {
    console.error("Base token build failed:");
    for (const error of built.errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log(`Built core tokens in ${path.relative(root, baseOutput)}.`);

  for (const brand of parsed) {
    const merged = applyOverrides(baseTrees, brand.overrides);
    const output = path.join(path.dirname(brand.file), "generated");
    const result = buildArtifacts(merged, output, {
      namespace: "brand",
      name: brand.name,
      schemaVersion: config.schemaVersion,
    });
    if (result.errors.length) {
      console.error(
        `Brand build failed for ${path.relative(root, brand.file)}:`,
      );
      for (const error of result.errors) console.error(`  - ${error}`);
      process.exit(1);
    }
    if (brand.legacy) {
      console.log(`  (legacy brand.tokens.json merged via DTCG overrides)`);
    }
    console.log(`Generated brand artifacts in ${path.relative(root, output)}.`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
