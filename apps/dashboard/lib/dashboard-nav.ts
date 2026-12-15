import type { ShellNavNode } from "@dechasaejara/react";
import type { getDashboardCatalog } from "./catalog";

type Catalog = ReturnType<typeof getDashboardCatalog>;

export function buildDashboardNav(catalog: Catalog): ShellNavNode[] {
  const categoryBranches: ShellNavNode[] = (
    catalog.designElementCategories ?? []
  ).map((category) => ({
    id: `category-${category.id}`,
    label: category.label,
    icon: category.icon,
    defaultOpen: true,
    children: category.components.map((component) => ({
      id: component.slug,
      label: component.name,
      href: `/components/${component.slug}`,
      icon: "record",
    })),
  }));

  return [
    {
      id: "brands",
      label: "Brand library",
      href: "/",
      icon: "users",
    },
    {
      id: "components",
      label: "Components",
      href: "/components",
      icon: "product",
      defaultOpen: true,
      children: categoryBranches,
    },
  ];
}
