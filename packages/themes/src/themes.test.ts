import { describe, expect, it } from "vitest";
import {
  createTheme,
  defaultTheme,
  extendTheme,
  resolveTheme,
  themeToCssVariables,
} from "./index.js";

describe("extendTheme", () => {
  it("does not mutate the base theme", () => {
    const base = structuredClone(defaultTheme);
    const snapshot = JSON.stringify(base);
    const next = extendTheme(base, {
      colors: { primary: "#123456" },
      name: "Override",
    });
    expect(JSON.stringify(base)).toBe(snapshot);
    expect(next.colors.primary).toBe("#123456");
    expect(base.colors.primary).toBe(defaultTheme.colors.primary);
  });

  it("deep-merges component and mode overrides", () => {
    const next = extendTheme(defaultTheme, {
      modes: { dark: { background: "#101010" } },
      components: { button: { paddingX: "20px" } },
    });
    expect(next.modes?.dark?.background).toBe("#101010");
    expect(next.components?.button?.paddingX).toBe("20px");
    expect(next.components?.button?.radius).toBe(
      defaultTheme.components?.button?.radius,
    );
  });
});

describe("theme isolation", () => {
  it("derives brand dark mode instead of forcing Mehbub dark defaults", () => {
    const custom = createTheme({
      name: "Custom Brand",
      colors: {
        ...defaultTheme.colors,
        primary: "#016BC4",
        background: "#f0f7fc",
        surface: "#ffffff",
      },
    });
    expect(custom.modes?.dark).toBeUndefined();
    const dark = resolveTheme(custom, "dark");
    expect(dark.colors.primary).toBe("#016BC4");
    expect(dark.colors.background).toBe("#0f172a");
    expect(dark.colors.surface).toBe("#1e293b");
    expect(dark.colors.background).not.toBe(
      defaultTheme.modes?.dark?.background,
    );
  });

  it("keeps explicit brand dark overrides", () => {
    const custom = createTheme({
      name: "Custom Dark",
      colors: { ...defaultTheme.colors, primary: "#016BC4" },
      modes: { dark: { primary: "#4894D5", background: "#0C0D10" } },
    });
    const dark = resolveTheme(custom, "dark");
    expect(dark.colors.primary).toBe("#4894D5");
    expect(dark.colors.background).toBe("#0C0D10");
  });

  it("resolves two brands independently", () => {
    const alpha = createTheme({
      name: "Alpha",
      colors: { ...defaultTheme.colors, primary: "#111111" },
    });
    const beta = createTheme({
      name: "Beta",
      colors: { ...defaultTheme.colors, primary: "#222222" },
    });
    expect(resolveTheme(alpha).colors.primary).toBe("#111111");
    expect(resolveTheme(beta).colors.primary).toBe("#222222");
    expect(
      themeToCssVariables(alpha, "light", { designStyle: "flat" })[
        "--agency-color-action-primary"
      ],
    ).toBe("#111111");
    expect(
      themeToCssVariables(beta, "light", { designStyle: "flat" })[
        "--agency-color-action-primary"
      ],
    ).toBe("#222222");
  });

  it("modern applies brand palette across shell surfaces and accent", () => {
    const brand = createTheme({
      name: "Brand Blue",
      colors: {
        ...defaultTheme.colors,
        primary: "#016BC4",
        background: "#f0f7fc",
        surface: "#ffffff",
      },
    });
    const light = themeToCssVariables(brand, "light", {
      designStyle: "modern",
    });
    expect(light["--accent-primary"]).toBe("#016BC4");
    expect(light["--agency-color-primary"]).toBe("#016BC4");
    expect(light["--surface-canvas"]).toBe("#f0f7fc");
    expect(light["--surface-sidebar"]).toBe(light["--surface-topbar"]);
    expect(light["--surface-sidebar"]).toBe("#ffffff");
  });

  it("every design style keeps brand accent with cohesive shell surfaces", () => {
    const brand = createTheme({
      name: "Brand Blue",
      colors: {
        ...defaultTheme.colors,
        primary: "#016BC4",
        background: "#f0f7fc",
      },
    });
    for (const designStyle of [
      "flat",
      "minimalist",
      "bento",
      "modern",
    ] as const) {
      const vars = themeToCssVariables(brand, "light", { designStyle });
      expect(vars["--accent-primary"]).toBe("#016BC4");
      expect(vars["--surface-sidebar"]).toBe(vars["--surface-topbar"]);
      expect(vars["--surface-canvas"]).toBe("#f0f7fc");
    }
  });

  it("emits deprecated CSS aliases alongside semantic variables", () => {
    const variables = themeToCssVariables(defaultTheme, "dark", {
      designStyle: "flat",
    });
    expect(variables["--agency-color-bg-background"]).toBe(
      variables["--agency-color-background"],
    );
    expect(variables["--agency-color-text-primary"]).toBe(
      variables["--agency-color-text"],
    );
  });

  it("emits warning semantic token for light and dark modes", () => {
    const light = themeToCssVariables(defaultTheme, "light");
    const dark = themeToCssVariables(defaultTheme, "dark");
    expect(light["--agency-color-warning"]).toBe("#8a5300");
    expect(dark["--agency-color-warning"]).toBe("#f2b84b");
    expect(light["--color-focus"]).toBe("#9a6400");
    expect(dark["--color-border-control"]).toBe("#9aa3b8");
  });
});
