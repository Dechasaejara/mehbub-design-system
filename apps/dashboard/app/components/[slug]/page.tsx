import { notFound } from "next/navigation";
import { AgencyProvider } from "@dechasaejara/react";
import { EgmsTheme } from "@dechasaejara/brand-egms";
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

  return (
    <AgencyProvider theme={EgmsTheme}>
      <WorkspaceRoute
        title={component.name}
        platformVersion={catalog.reactVersion}
        variant="docs"
      >
        <ComponentDocsView
          name={component.name}
          description={
            component.description ??
            `${component.name} from the Mehbub React design system.`
          }
          maturity={component.maturity}
          packageName={component.package}
          packageVersion={component.packageVersion}
          since={component.since}
        />
      </WorkspaceRoute>
    </AgencyProvider>
  );
}
