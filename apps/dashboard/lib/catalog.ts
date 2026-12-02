import catalog from "../data/catalog.json";

export type DashboardComponent = (typeof catalog.components)[number];
export type DashboardPackage = (typeof catalog.packages)[number];

export function getDashboardCatalog() {
  return catalog;
}

export function getComponentBySlug(slug: string) {
  return catalog.components.find((component) => component.slug === slug);
}

export function slugifyComponentName(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}
