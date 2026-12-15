import { notFound } from "next/navigation";
import { ComponentDocsView } from "../../_components/ComponentDocsView";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";
import { getComponentBySlug, getDashboardCatalog } from "../../../lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDashboardCatalog().components.map((component) => ({
    slug: component.slug,
  }));
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);
  const catalog = getDashboardCatalog();
  if (!component) notFound();

  const description =
    component.description ??
    `${component.name} from the Mehbub React design system.`;

  return (
    <WorkspaceRoute
      title={component.name}
      platformVersion={catalog.reactVersion}
      variant="docs"
    >
      <ComponentDocsView
        name={component.name}
        eyebrow={component.categoryLabel}
        description={description}
        maturity={component.maturity}
        packageName={component.package}
        packageVersion={component.packageVersion}
        since={component.since}
      />
    </WorkspaceRoute>
  );
}
