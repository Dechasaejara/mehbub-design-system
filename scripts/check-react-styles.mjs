#!/usr/bin/env node
/**
 * Guard: @dechasaejara/react ships a single bundled styles.css with no relative
 * @import stubs, and includes expected component class prefixes.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadConfig } from "./lib/config.mjs";

const { root } = loadConfig();
const reactRoot = join(root, "packages", "react");
const stylesPath = join(reactRoot, "styles.css");

const REQUIRED_PREFIXES = [
  ".agency-button",
  ".agency-sidebar",
  ".agency-data-grid",
];

const BANNED_SPLIT_FILES = ["shell.css", "data-grid.css", "admin-ui.css"];

function fail(message) {
  console.error(`check-react-styles: ${message}`);
  process.exit(1);
}

if (!existsSync(stylesPath)) {
  fail(`missing ${stylesPath}`);
}

const css = readFileSync(stylesPath, "utf8");

const relativeImports = [
  ...css.matchAll(/@import\s+["'](\.\/[^"']+)["']/g),
].map((m) => m[1]);
if (relativeImports.length) {
  fail(
    `styles.css must not contain relative @import rules (found: ${relativeImports.join(", ")}). Inline CSS into styles.css instead.`,
  );
}

for (const prefix of REQUIRED_PREFIXES) {
  if (!css.includes(prefix)) {
    fail(`styles.css is missing expected class prefix ${prefix}`);
  }
}

for (const name of BANNED_SPLIT_FILES) {
  if (existsSync(join(reactRoot, name))) {
    fail(
      `${name} must not exist beside styles.css — keep a single bundled stylesheet.`,
    );
  }
}

const pkg = JSON.parse(readFileSync(join(reactRoot, "package.json"), "utf8"));
const files = pkg.files ?? [];
if (!files.includes("styles.css") || !files.includes("dist")) {
  fail(
    'package.json "files" must include "dist" and "styles.css" only for CSS',
  );
}
for (const banned of BANNED_SPLIT_FILES) {
  if (files.includes(banned)) {
    fail(`package.json "files" must not include ${banned}`);
  }
}
if (!pkg.exports?.["./styles.css"]) {
  fail('package.json exports must expose "./styles.css"');
}
const ALLOWED_CSS_EXPORTS = new Set(["./styles.css", "./tailwind.css"]);
for (const key of Object.keys(pkg.exports ?? {})) {
  if (key.endsWith(".css") && !ALLOWED_CSS_EXPORTS.has(key)) {
    fail(`package.json must not export extra CSS entry ${key}`);
  }
}
if (!css.includes("@layer agency.components")) {
  fail(
    "styles.css must wrap component rules in @layer agency.components for Tailwind override compatibility",
  );
}
const tailwindBridgePath = join(reactRoot, "styles", "tailwind.css");
if (!existsSync(tailwindBridgePath)) {
  fail(`missing Tailwind token bridge ${tailwindBridgePath}`);
}
if (pkg.style !== "./styles.css") {
  fail('package.json "style" must be "./styles.css"');
}

// Pack would exclude undeclared files; also ensure no other root *.css sneak in.
const extraCss = readdirSync(reactRoot).filter(
  (name) => name.endsWith(".css") && name !== "styles.css",
);
if (extraCss.length) {
  fail(`unexpected CSS files in package root: ${extraCss.join(", ")}`);
}

// Opt-in design style presets: geometry and material only, scoped to the
// data-design-style attribute, never brand colors or fonts.
const DESIGN_STYLE_PRESETS = [
  "modern",
  "flat",
  "minimalist",
  "glassmorphism",
  "neumorphism",
  "neobrutalism",
  "clay",
  "bento",
  "editorial",
  "dense",
  "y2k",
  "aurora",
];
for (const preset of DESIGN_STYLE_PRESETS) {
  const presetPath = join(reactRoot, "styles", "presets", `${preset}.css`);
  if (!existsSync(presetPath)) {
    fail(`missing design style preset ${presetPath}`);
  }
  const presetCss = readFileSync(presetPath, "utf8");
  if (!presetCss.includes(`[data-design-style="${preset}"]`)) {
    fail(`${preset}.css must be scoped to [data-design-style="${preset}"]`);
  }
  if (/--agency-(color|font)-[a-z0-9-]+\s*:/.test(presetCss)) {
    fail(`${preset}.css must not set brand colors or fonts`);
  }
}

const coveragePath = join(
  reactRoot,
  "styles",
  "presets",
  "preset-coverage.css",
);
if (!existsSync(coveragePath)) {
  fail(`missing shared preset coverage ${coveragePath}`);
}
const coverageCss = readFileSync(coveragePath, "utf8");
if (!coverageCss.includes("[data-design-style]")) {
  fail("preset-coverage.css must target [data-design-style]");
}
if (/--agency-(color|font)-[a-z0-9-]+\s*:/.test(coverageCss)) {
  fail("preset-coverage.css must not set brand colors or fonts");
}

const styleLanguagePath = join(
  reactRoot,
  "styles",
  "presets",
  "style-language.css",
);
if (!existsSync(styleLanguagePath)) {
  fail(`missing deep style language ${styleLanguagePath}`);
}
const styleLanguageCss = readFileSync(styleLanguagePath, "utf8");
if (!styleLanguageCss.includes('[data-design-style="aurora"]')) {
  fail("style-language.css must cover every design style");
}
if (/--agency-(color|font)-[a-z0-9-]+\s*:/.test(styleLanguageCss)) {
  fail("style-language.css must not set brand colors or fonts");
}

const STYLE_CSS_FILES = [
  ...DESIGN_STYLE_PRESETS.map((preset) =>
    join(reactRoot, "styles", "presets", `${preset}.css`),
  ),
  coveragePath,
  styleLanguagePath,
  join(reactRoot, "styles", "presets", "shell-chrome.css"),
];
const HARDCODED_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|hsl)a?\(/;
for (const file of STYLE_CSS_FILES) {
  const css = readFileSync(file, "utf8");
  if (HARDCODED_COLOR.test(css)) {
    fail(`${file} must not contain hardcoded color literals`);
  }
  const fontDeclarations = css.match(/font-family\s*:[^;]+/g) ?? [];
  if (fontDeclarations.some((decl) => !/font-family\s*:\s*var\(/.test(decl))) {
    fail(`${file} must not contain hardcoded font-family strings`);
  }
}

const shellChromePath = join(
  reactRoot,
  "styles",
  "presets",
  "shell-chrome.css",
);
if (!existsSync(shellChromePath)) {
  fail(`missing shared shell chrome ${shellChromePath}`);
}
const shellChromeCss = readFileSync(shellChromePath, "utf8");
if (!shellChromeCss.includes(".agency-root[data-design-style]")) {
  fail("shell-chrome.css must target .agency-root[data-design-style]");
}
if (/--agency-(color|font)-[a-z0-9-]+\s*:/.test(shellChromeCss)) {
  fail("shell-chrome.css must not set brand colors or fonts");
}

console.log(
  "check-react-styles: OK (bundled styles.css, no relative @import, required prefixes present, design style presets valid).",
);
