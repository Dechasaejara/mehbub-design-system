/** Slugs that use the interactive studio golden layout instead of example sections. */
export const GOLDEN_COMPONENT_SLUGS = new Set(["button"]);

export function isGoldenComponentSlug(slug: string) {
  return GOLDEN_COMPONENT_SLUGS.has(slug);
}
