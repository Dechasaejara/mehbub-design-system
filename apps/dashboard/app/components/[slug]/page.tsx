import Link from "next/link";
import { notFound } from "next/navigation";
import { AgencyProvider, Card, Tag } from "@dechasaejara/react";
import { ClientAlphaTheme } from "@dechasaejara/brand-client-alpha";
import { ComponentPreview } from "../../_components/ComponentPreview";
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
    <AgencyProvider theme={ClientAlphaTheme}>
      <WorkspaceRoute
        title={component.name}
        eyebrow="COMPONENT LIBRARY"
        description={
          component.description ??
          `${component.name} from the Mehbub React design system.`
        }
        actions={
          <Link className="route-back-link" href="/components">
            ← All components
          </Link>
        }
        platformVersion={catalog.reactVersion}
      >
        <div className="detail-layout">
          <div className="detail-main-column">
            <Card className="detail-preview-card">
              <div className="detail-section-heading">
                <div>
                  <Tag tone="green">{component.maturity}</Tag>
                  <h2>Preview</h2>
                  <p>Rendered with the active brand theme.</p>
                </div>
                <Link className="text-link" href="/playground">
                  Open playground →
                </Link>
              </div>
              <div className="detail-preview-stage">
                <ComponentPreview name={component.name} />
              </div>
            </Card>
          </div>
          <aside className="detail-side-column">
            <Card className="detail-meta">
              <h2>Component details</h2>
              <dl>
                <div>
                  <dt>Package</dt>
                  <dd>{component.package}</dd>
                </div>
                <div>
                  <dt>Version</dt>
                  <dd>{component.packageVersion}</dd>
                </div>
                <div>
                  <dt>Since</dt>
                  <dd>{component.since}</dd>
                </div>
                <div>
                  <dt>Import</dt>
                  <dd>
                    <code>{`import { ${component.name} } from "${component.package}";`}</code>
                  </dd>
                </div>
              </dl>
            </Card>
          </aside>
        </div>
      </WorkspaceRoute>
    </AgencyProvider>
  );
}