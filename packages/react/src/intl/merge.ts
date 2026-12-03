import type { AgencyMessages, DeepPartialAgencyMessages } from "./types.js";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function deepMergeMessages(
  base: AgencyMessages,
  patch?: DeepPartialAgencyMessages,
): AgencyMessages {
  if (!patch) return base;
  const out = structuredClone(base) as AgencyMessages;
  for (const section of Object.keys(patch) as Array<
    keyof DeepPartialAgencyMessages
  >) {
    const patchSection = patch[section];
    if (!patchSection || !isPlainObject(patchSection)) continue;
    const target = out[section] as Record<string, string>;
    for (const [key, value] of Object.entries(patchSection)) {
      if (typeof value === "string") target[key] = value;
    }
  }
  return out;
}

export function mergeLocaleCatalog(
  base: AgencyMessages,
  locales: Record<string, DeepPartialAgencyMessages | undefined>,
): Record<string, AgencyMessages> {
  const catalog: Record<string, AgencyMessages> = { en: base };
  for (const [locale, patch] of Object.entries(locales)) {
    if (locale === "en" || !patch) continue;
    catalog[locale] = deepMergeMessages(base, patch);
  }
  return catalog;
}
