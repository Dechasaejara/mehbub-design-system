import {
  MEHBUB_SIDEBAR_SECTIONS,
  type ShellNavNode,
  type SidebarSection,
} from "@dechasaejara/react";
import type { getDashboardCatalog } from "./catalog";

type Catalog = ReturnType<typeof getDashboardCatalog>;
type Category = NonNullable<Catalog["designElementCategories"]>[number];

/** Extra studio/demo pages nested under the matching component category. */
const CATEGORY_EXTRAS: Record<string, ShellNavNode[]> = {
  actions: [
    {
      id: "buttons-lab",
      label: "Buttons lab",
      href: "/buttons",
    },
  ],
  "form-controls": [
    {
      id: "form-select",
      label: "Form Select studio",
      href: "/forms/select",
    },
    {
      id: "forms-overview",
      label: "Forms overview",
      href: "/forms",
    },
    {
      id: "date-picker-studio",
      label: "Date picker studio",
      href: "/forms/date-picker",
    },
  ],
  overlays: [
    {
      id: "modals-studio",
      label: "Modals studio",
      href: "/elements/modals",
    },
  ],
  navigation: [
    {
      id: "navs-tabs-studio",
      label: "Navs & Tabs studio",
      href: "/elements/navs-tabs",
    },
    {
      id: "breadcrumb-studio",
      label: "Breadcrumb studio",
      href: "/elements/breadcrumb",
    },
  ],
  "data-display": [
    {
      id: "charts-page",
      label: "Charts page",
      href: "/charts",
    },
    {
      id: "tables-page",
      label: "Tables page",
      href: "/tables",
    },
  ],
};

function categoryToBranch(category: Category): ShellNavNode {
  const componentChildren: ShellNavNode[] = category.components.map(
    (component) => ({
      id: component.slug,
      label: component.name,
      href: `/components/${component.slug}`,
    }),
  );
  const extras = CATEGORY_EXTRAS[category.id] ?? [];

  return {
    id: `category-${category.id}`,
    label: category.label,
    icon: category.icon || "product",
    // Only path ancestors auto-open; keep the rail collapsed by default.
    defaultOpen: false,
    children: [...componentChildren, ...extras],
  };
}

/**
 * Workspace hubs + Components library as collapsible categories with children.
 * Studio/demo pages nest under the related category (no duplicate top-level links).
 */
export function buildDashboardNavSections(catalog?: Catalog): SidebarSection[] {
  const categories = (catalog?.designElementCategories ?? [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const workspace =
    MEHBUB_SIDEBAR_SECTIONS.find((section) => section.id === "workspace") ??
    MEHBUB_SIDEBAR_SECTIONS[0];

  if (categories.length === 0) {
    return [...MEHBUB_SIDEBAR_SECTIONS, PAGES_SECTION];
  }

  return [
    workspace,
    {
      id: "components-library",
      heading: "COMPONENTS",
      items: categories.map(categoryToBranch),
    },
    PAGES_SECTION,
  ];
}

const PAGES_SECTION: SidebarSection = {
  id: "pages",
  heading: "PAGES",
  items: [
    {
      id: "page-studio",
      label: "Component studio",
      icon: "sparkles",
      href: "/studio",
    },
    {
      id: "page-layouts",
      label: "Layouts",
      icon: "layers",
      href: "/layouts",
    },
    {
      id: "page-not-found",
      label: "404 Not Found",
      icon: "alert",
      href: "/pages/not-found",
    },
    {
      id: "page-empty",
      label: "Empty state",
      icon: "file",
      href: "/pages/empty",
    },
    {
      id: "page-error",
      label: "Error state",
      icon: "shield",
      href: "/pages/error",
    },
    {
      id: "page-loading",
      label: "Loading state",
      icon: "sparkles",
      href: "/pages/loading",
    },
  ],
};

/** @deprecated Prefer `buildDashboardNavSections`. */
export function buildDashboardNav(catalog?: Catalog) {
  return buildDashboardNavSections(catalog).flatMap((section) => section.items);
}
