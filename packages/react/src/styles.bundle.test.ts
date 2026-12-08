import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const reactRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const styles = readFileSync(join(reactRoot, "styles.css"), "utf8");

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
});
