/** Slugs that use a custom golden detail layout instead of ComponentDocsView. */
export const GOLDEN_COMPONENT_SLUGS = new Set<string>([]);

export function isGoldenComponentSlug(slug: string) {
  return GOLDEN_COMPONENT_SLUGS.has(slug);
}
