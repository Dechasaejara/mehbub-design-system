import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const reactRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const styles = readFileSync(join(reactRoot, "styles.css"), "utf8");
const tailwindBridge = readFileSync(
  join(reactRoot, "styles", "tailwind.css"),
  "utf8",
);

describe("styles.css bundle", () => {
  it("has no relative @import rules", () => {
    expect(styles).not.toMatch(/@import\s+["']\.\//);
  });

  it("includes expected component class prefixes", () => {
    for (const prefix of [
      ".agency-button",
      ".agency-sidebar",
      ".agency-data-grid",
    ]) {
      expect(styles).toContain(prefix);
    }
  });

  it("wraps base styles in @layer agency.components for Tailwind override compatibility", () => {
    expect(styles).toContain(
      "@layer agency.tokens, agency.components, agency.dashboard, agency.presets;",
    );
    expect(styles).toContain("@layer agency.components {");
  });

  it("ships an optional Tailwind token bridge mapping --agency-* variables", () => {
    expect(tailwindBridge).toContain("@theme inline");
    expect(tailwindBridge).toContain(
      "--color-agency-primary: var(--agency-color-primary);",
    );
    expect(tailwindBridge).toContain(
      "--radius-agency-md: var(--agency-radius-md, 8px);",
    );
  });
});
