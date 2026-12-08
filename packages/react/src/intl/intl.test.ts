import { describe, expect, it } from "vitest";
import { enMessages } from "./messages/en.js";
import enLocale from "./messages/locales/en.json";
import { deepMergeMessages } from "./merge.js";
import { translate } from "./translate.js";
import { defineAgencyMessages } from "./AgencyIntlProvider.js";

describe("Agency intl", () => {
  it("loads en from JSON catalog", () => {
    expect(enMessages).toEqual(enLocale);
  });

  it("interpolates variables", () => {
    expect(
      translate(enMessages, enMessages, "grid.recordCount", { count: 3 }),
    ).toBe("3 records");
  });

  it("merges locale patches onto English", () => {
    const am = defineAgencyMessages({
      grid: { search: "ፈልግ" },
    });
    const merged = deepMergeMessages(enMessages, am);
    expect(merged.grid.search).toBe("ፈልግ");
    expect(merged.grid.filters).toBe(enMessages.grid.filters);
  });

  it("falls back to English for missing keys", () => {
    const partial = deepMergeMessages(enMessages, {
      grid: { search: "ፈልግ" },
    });
    expect(translate(partial, enMessages, "grid.export")).toBe(
      enMessages.grid.export,
    );
  });
});
