#!/usr/bin/env node
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const root = process.cwd();
const jsonMode = process.argv.includes("--json");

async function walk(dir) {
  const out = [];
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function measureFiles(files) {
  let raw = 0;
  let gzip = 0;
  for (const file of files) {
    const buf = await readFile(file);
    raw += buf.byteLength;
    gzip += gzipSync(buf).byteLength;
  }
  return { files: files.length, raw, gzip };
}

function fmt(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

const reactRoot = join(root, "packages/react");
const themesRoot = join(root, "packages/themes");

const presetsDir = join(reactRoot, "styles/presets");
const presetFiles = (await walk(presetsDir)).filter((f) => f.endsWith(".css"));

const rows = [];

// Core CSS
const coreCssPath = join(reactRoot, "styles.css");
await stat(coreCssPath);
rows.push({
  label: "@dechasaejara/react/styles.css",
  ...(await measureFiles([coreCssPath])),
});

// Presets
for (const file of presetFiles.sort()) {
  rows.push({
    label: `@dechasaejara/react/${relative(reactRoot, file).replace(/\\/g, "/")}`,
    ...(await measureFiles([file])),
  });
}

// React ESM JS
const reactJs = (await walk(join(reactRoot, "dist/esm"))).filter((f) =>
  f.endsWith(".js"),
);
rows.push({
  label: "@dechasaejara/react (dist/esm JS)",
  ...(await measureFiles(reactJs)),
});

// Locale messages
const messages = (await walk(join(reactRoot, "messages"))).filter((f) =>
  f.endsWith(".json"),
);
rows.push({
  label: "@dechasaejara/react/messages/*.json",
  ...(await measureFiles(messages)),
});

// Themes ESM JS
const themesJs = (await walk(join(themesRoot, "dist/esm"))).filter((f) =>
  f.endsWith(".js"),
);
rows.push({
  label: "@dechasaejara/themes (dist/esm JS)",
  ...(await measureFiles(themesJs)),
});

if (jsonMode) {
  console.log(JSON.stringify(rows, null, 2));
} else {
  console.log("\nMehbub Design System — Bundle Size Report\n");
  console.log(
    `${"Artifact".padEnd(50)} ${"Raw".padStart(10)} ${"Gzip".padStart(10)}`,
  );
  console.log("-".repeat(72));
  for (const row of rows) {
    console.log(
      `${row.label.padEnd(50)} ${fmt(row.raw).padStart(10)} ${fmt(row.gzip).padStart(10)}`,
    );
  }
  console.log("");
}
