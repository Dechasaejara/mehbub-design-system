import { describe, expect, it } from "vitest";
import {
  DESIGN_STYLES,
  defaultTheme,
  resolveTheme,
  themeToCssVariables,
} from "./index.js";

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((offset) => {
    const c = parseInt(value.slice(offset, offset + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe("design styles", () => {
  it("exposes the eleven production styles", () => {
    expect([...DESIGN_STYLES]).toEqual([
      "modern",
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
    ]);
  });

  it("drops brand geometry for modern (Mehbub) so the preset owns it", () => {
    const variables = themeToCssVariables(defaultTheme, "light", {
      designStyle: "modern",
    });
    expect(variables["--agency-radius-md"]).toBeUndefined();
    expect(variables["--agency-shadow-sm"]).toBeUndefined();
  });

  it("drops brand geometry for all styles so presets can own it", () => {
    for (const designStyle of [
      "modern",
      "minimalist",
      "clay",
      "glassmorphism",
    ] as const) {
      const variables = themeToCssVariables(defaultTheme, "light", {
        designStyle,
      });
      expect(variables["--agency-radius-md"]).toBeUndefined();
      expect(variables["--agency-shadow-sm"]).toBeUndefined();
      expect(variables["--agency-button-radius"]).toBeUndefined();
    }
  });

  it("never drops brand colors or fonts for non-modern styles", () => {
    const variables = themeToCssVariables(defaultTheme, "dark", {
      designStyle: "editorial",
    });
    expect(variables["--agency-color-action-primary"]).toBeDefined();
    expect(variables["--agency-color-bg-background"]).toBeDefined();
    expect(variables["--agency-font-family"]).toBeDefined();
  });

  it("modern keeps fonts and brand accent across shell chrome", () => {
    const variables = themeToCssVariables(defaultTheme, "light", {
      designStyle: "modern",
    });
    expect(variables["--agency-font-family"]).toBeDefined();
    expect(variables["--accent-primary"]).toBe(defaultTheme.colors.primary);
    expect(variables["--surface-topbar"]).toBe(variables["--surface-sidebar"]);
  });

  it("every style keeps cohesive sidebar/topbar surfaces", () => {
    for (const designStyle of DESIGN_STYLES) {
      const variables = themeToCssVariables(defaultTheme, "dark", {
        designStyle,
      });
      expect(variables["--surface-topbar"]).toBe(
        variables["--surface-sidebar"],
      );
      expect(variables["--surface-canvas"]).toBe("#22223d");
    }
  });
});

describe("default brand contrast (WCAG AA, 4.5:1 for text)", () => {
  for (const mode of ["light", "dark"] as const) {
    it(`${mode}: text and primary foreground pass`, () => {
      const colors = resolveTheme(defaultTheme, mode).colors;
      expect(contrast(colors.text, colors.background)).toBeGreaterThanOrEqual(
        4.5,
      );
      expect(contrast(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(
        4.5,
      );
    });
  }
});
