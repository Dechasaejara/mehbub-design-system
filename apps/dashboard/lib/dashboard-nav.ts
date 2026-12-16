import { MEHBUB_SIDEBAR_SECTIONS, type SidebarSection } from "@dechasaejara/react";
import type { getDashboardCatalog } from "./catalog";

type Catalog = ReturnType<typeof getDashboardCatalog>;

/**
 * Modern (Mehbub) sidebar for the dashboard studio.
 * Uses the shared MEHBUB_SIDEBAR_SECTIONS preset from @dechasaejara/react.
 */
export function buildDashboardNavSections(
  _catalog?: Catalog,
): SidebarSection[] {
  return MEHBUB_SIDEBAR_SECTIONS;
}

/** @deprecated Prefer `buildDashboardNavSections`. */
export function buildDashboardNav(catalog?: Catalog) {
  return buildDashboardNavSections(catalog).flatMap((section) => section.items);
}
