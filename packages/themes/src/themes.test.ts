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
    expect(themeToCssVariables(alpha)["--agency-color-action-primary"]).toBe(
      "#111111",
    );
    expect(themeToCssVariables(beta)["--agency-color-action-primary"]).toBe(
      "#222222",
    );
  });

  it("emits deprecated CSS aliases alongside semantic variables", () => {
    const variables = themeToCssVariables(defaultTheme, "dark");
    expect(variables["--agency-color-bg-background"]).toBe(
      variables["--agency-color-background"],
    );
    expect(variables["--agency-color-text-primary"]).toBe(
      variables["--agency-color-text"],
    );
  });
});
