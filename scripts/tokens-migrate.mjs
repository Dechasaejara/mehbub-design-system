#!/usr/bin/env node
/**
 * Converts legacy brand.tokens.json (flat colors/modes) to DTCG override deltas.
 */
import fs from "node:fs";
import path from "node:path";
import { root, loadConfig } from "./lib/config.mjs";

const LEGACY_COLOR_MAP = {
  primary: ["color", "action", "primary"],
  onPrimary: ["color", "action", "on-primary"],
  background: ["color", "bg", "background"],
  surface: ["color", "bg", "surface"],
  text: ["color", "text", "primary"],
  muted: ["color", "text", "muted"],
  border: ["color", "border", "default"],
  danger: ["color", "danger"],
  success: ["color", "success"],
};

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function setNested(target, segments, leaf) {
  let node = target;
  for (let i = 0; i < segments.length - 1; i += 1) {
    const key = segments[i];
    if (!isRecord(node[key])) node[key] = {};
    node = node[key];
  }
  node[segments.at(-1)] = leaf;
}

function colorLeaf(hex, darkHex) {
  const leaf = { $value: hex, $type: "color" };
  if (darkHex) {
    leaf.$extensions = { "com.dechasaejara.mode.dark": { $value: darkHex } };
  }
  return leaf;
}

export function legacyBrandToDtcgOverrides(legacy) {
  const primitive = {};
  const semantic = {};
  const component = {};

  if (isRecord(legacy.colors)) {
    for (const [role, hex] of Object.entries(legacy.colors)) {
      const path = LEGACY_COLOR_MAP[role];
      if (!path || typeof hex !== "string") continue;
      const darkHex = legacy.modes?.dark?.[role];
      setNested(
        semantic,
        path,
        colorLeaf(hex, typeof darkHex === "string" ? darkHex : undefined),
      );
    }
  }

  if (typeof legacy.typography?.fontFamily === "string") {
    setNested(primitive, ["typography", "fontFamily"], {
      $value: legacy.typography.fontFamily,
      $type: "fontFamily",
    });
  }

  if (isRecord(legacy.components)) {
    const componentMap = {
      button: {
        radius: ["button", "radius"],
        paddingX: ["button", "padding-x"],
        paddingY: ["button", "padding-y"],
        fontWeight: ["button", "font-weight"],
      },
      card: { radius: ["card", "radius"], padding: ["card", "padding"] },
      input: {
        radius: ["input", "radius"],
        paddingX: ["input", "padding-x"],
        paddingY: ["input", "padding-y"],
      },
    };
    for (const [group, props] of Object.entries(componentMap)) {
      const source = legacy.components[group];
      if (!isRecord(source)) continue;
      for (const [key, segments] of Object.entries(props)) {
        const value = source[key];
        if (value === undefined) continue;
        const type = key === "fontWeight" ? "fontWeight" : "dimension";
        setNested(component, segments, { $value: value, $type: type });
      }
    }
  }

  return {
    format: "dtcg-overrides",
    schemaVersion: loadConfig().schemaVersion,
    name: legacy.name ?? "brand",
    overrides: { primitive, semantic, component },
    migratedFrom: "legacy-brand-tokens",
  };
}

export function isLegacyBrandTokens(data) {
  return (
    isRecord(data) && isRecord(data.colors) && data.format !== "dtcg-overrides"
  );
}

function main() {
  const targets = process.argv.slice(2);
  const files =
    targets.length > 0
      ? targets.map((file) => path.resolve(root, file))
      : fs
          .readdirSync(path.join(root, "packages"), { withFileTypes: true })
          .filter(
            (entry) => entry.isDirectory() && entry.name.startsWith("brand-"),
          )
          .map((entry) =>
            path.join(root, "packages", entry.name, "brand.tokens.json"),
          )
          .filter((file) => fs.existsSync(file));

  let migrated = 0;
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    if (!isLegacyBrandTokens(data)) {
      console.log(
        `Skip ${path.relative(root, file)} (already DTCG or unknown format).`,
      );
      continue;
    }
    const output = legacyBrandToDtcgOverrides(data);
    const outPath = file.replace(/\.json$/, ".dtcg.json");
    fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
    migrated += 1;
    console.log(`Wrote ${path.relative(root, outPath)}`);
  }
  if (!migrated) console.log("No legacy brand token files to migrate.");
}

if (import.meta.url === new URL(process.argv[1], "file:").href) main();
