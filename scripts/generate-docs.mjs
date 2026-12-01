#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root, scope } = loadConfig();
const registryPath = path.join(root, "registry/components.json");
const outPath = path.join(root, "docs/COMPONENT-CATALOG.md");
const registry = fs.existsSync(registryPath)
  ? JSON.parse(fs.readFileSync(registryPath, "utf8"))
  : { components: [] };

const lines = [
  "# Component catalog",
  "",
  `Generated from \`registry/components.json\` for \`${scope}/react\` and \`${scope}/react-native\`.`,
  "",
  "| Component | Maturity | Platforms | Since | Notes |",
  "| --- | --- | --- | --- | --- |",
];

for (const component of registry.components ?? []) {
  lines.push(
    `| \`${component.name}\` | ${component.maturity} | ${(component.platforms ?? []).join(", ")} | ${component.since ?? "—"} | ${component.replacedBy ? `Replaced by ${component.replacedBy}` : (component.description ?? "")} |`,
  );
}

lines.push("", "Run `pnpm generate:docs` after updating the registry.", "");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n"));
console.log(`Wrote ${path.relative(root, outPath)}`);
