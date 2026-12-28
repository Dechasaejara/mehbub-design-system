import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const reactRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const presetsDir = join(reactRoot, "styles", "presets");
const PRESETS = [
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
] as const;

describe("design style presets", () => {
  for (const preset of PRESETS) {
    it(`${preset}.css is scoped to data-design-style and sets no brand tokens`, () => {
      const path = join(presetsDir, `${preset}.css`);
      expect(existsSync(path)).toBe(true);
      const css = readFileSync(path, "utf8");
      expect(css).toContain(`.agency-root[data-design-style="${preset}"]`);
      expect(css).not.toMatch(/--agency-(color|font)-[a-z0-9-]+\s*:/);
    });
  }

  it("preset-coverage.css styles shared primitives for every design style", () => {
    const path = join(presetsDir, "preset-coverage.css");
    expect(existsSync(path)).toBe(true);
    const css = readFileSync(path, "utf8");
    expect(css).toContain(":is(html, .agency-root)[data-design-style]");
    expect(css).toContain(".agency-drawer-panel");
    expect(css).toContain(".agency-file-upload-dropzone");
    expect(css).toContain(".agency-switch");
    expect(css).toContain(".agency-checkbox-indicator");
    expect(css).toContain('data-design-style="neobrutalism"');
    expect(css).toContain("html, .agency-root");
    expect(css).not.toMatch(/--agency-(color|font)-[a-z0-9-]+\s*:/);
  });

  it("shell-chrome.css provides shared layout for every design style", () => {
    const path = join(presetsDir, "shell-chrome.css");
    expect(existsSync(path)).toBe(true);
    const css = readFileSync(path, "utf8");
    expect(css).toContain(".agency-root[data-design-style]");
    expect(css).toContain(".agency-sidebar-rail-toggle");
    expect(css).toContain(".agency-page-header");
    expect(css).not.toMatch(/--agency-(color|font)-[a-z0-9-]+\s*:/);
  });

  it("style-language.css covers canvas, type, and every design style", () => {
    const path = join(presetsDir, "style-language.css");
    expect(existsSync(path)).toBe(true);
    const css = readFileSync(path, "utf8");
    for (const preset of PRESETS) {
      if (preset === "flat") continue;
      expect(css).toContain(`[data-design-style="${preset}"]`);
    }
    expect(css).toContain("prefers-reduced-motion");
    expect(css).toContain("var(--mds-font-style)");
    expect(css).not.toMatch(/--agency-(color|font)-[a-z0-9-]+\s*:/);
  });

  it("design style CSS uses theme tokens instead of hardcoded colors or fonts", () => {
    const files = [
      ...PRESETS.map((preset) => join(presetsDir, `${preset}.css`)),
      join(presetsDir, "preset-coverage.css"),
      join(presetsDir, "shell-chrome.css"),
      join(presetsDir, "style-language.css"),
    ];
    for (const path of files) {
      const css = readFileSync(path, "utf8");
      expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\b(?:rgb|hsl)a?\(/);
      const fontDeclarations = css.match(/font-family\s*:[^;]+/g) ?? [];
      expect(
        fontDeclarations.every((decl) => /font-family\s*:\s*var\(/.test(decl)),
      ).toBe(true);
    }
  });

  it("is excluded from the core styles.css bundle", () => {
    const core = readFileSync(join(reactRoot, "styles.css"), "utf8");
    expect(core).not.toContain('data-design-style="flat"');
  });
});
