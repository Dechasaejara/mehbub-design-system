import { describe, expect, it } from "vitest";
import {
  defaultTheme,
  resolveTheme,
  themeToCssVariables,
  type AgencyTheme,
} from "@dechasaejara/themes";

const brand: AgencyTheme = {
  ...defaultTheme,
  name: "Isolated test brand",
  colors: { ...defaultTheme.colors, primary: "#123456" },
  modes: { dark: { background: "#101010", text: "#F0F0F0" } },
  spacing: { 2: "9px" },
  shadows: {
    sm: { color: "#000000", offsetX: 0, offsetY: 2, blur: 4, opacity: 0.2 },
  },
};

describe("theme resolution", () => {
  it("applies a brand dark palette without mutating its light colors", () => {
    const dark = resolveTheme(brand, "dark");
    expect(dark.colors.background).toBe("#101010");
    expect(dark.colors.primary).toBe(defaultTheme.modes?.dark?.primary);
    expect(resolveTheme(brand).colors.background).toBe(
      defaultTheme.colors.background,
    );
    expect(brand.colors.background).toBe(defaultTheme.colors.background);
  });

  it("exports scoped CSS variables for spacing and cohesive shell colors", () => {
    const dark = themeToCssVariables(brand, "dark", { designStyle: "flat" });
    const light = themeToCssVariables(brand, "light", { designStyle: "flat" });
    // Shell surfaces are cohesive semantic tokens for every design style.
    expect(dark["--agency-color-background"]).toBe("#22223d");
    expect(light["--agency-color-background"]).toBe("#f3f3f9");
    // Non-modern styles keep brand accent (light); spacing stays brand-owned.
    // Geometry/shadows are owned by design-style presets, not theme CSS vars.
    expect(light["--agency-color-action-primary"]).toBe("#123456");
    expect(dark["--agency-space-2"]).toBe("9px");
    expect(dark["--agency-shadow-sm"]).toBeUndefined();
  });
});
