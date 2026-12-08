import { describe, expect, it } from "vitest";
import { listLatestUpgradeSpecs } from "./install.js";

describe("listLatestUpgradeSpecs", () => {
  it("pins each package to its own @latest", () => {
    const { runtime, dev } = listLatestUpgradeSpecs({
      scope: "@dechasaejara",
      brand: "egms",
      native: false,
      includeCli: true,
      cliPackageName: "@dechasaejara/cli",
      extraBrands: ["brand-client-alpha"],
    });
    expect(runtime).toEqual(
      expect.arrayContaining([
        "@dechasaejara/react@latest",
        "@dechasaejara/themes@latest",
        "@dechasaejara/brand-egms@latest",
        "@dechasaejara/brand-client-alpha@latest",
      ]),
    );
    expect(dev).toEqual(["@dechasaejara/cli@latest"]);
    const versions = [...runtime, ...dev].map((spec) => spec.split("@").pop());
    expect(new Set(versions)).toEqual(new Set(["latest"]));
  });
});
