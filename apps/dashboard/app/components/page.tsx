import Link from "next/link";
import { AgencyProvider, Card, Tag } from "@dechasaejara/react";
import { ClientAlphaTheme } from "@dechasaejara/brand-client-alpha";
import { ComponentPreview } from "../_components/ComponentPreview";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";
import { getDashboardCatalog } from "../../lib/catalog";

export default function ComponentsPage() {
  const catalog = getDashboardCatalog();

  return (
    <AgencyProvider theme={ClientAlphaTheme}>
      <WorkspaceRoute
        title="Components"
        eyebrow="COMPONENT LIBRARY"
        description="Auto-synced from registry/components.json and package versions on every dashboard build."
        actions={
          <Link className="route-primary-link" href="/playground">
            Open playground <span aria-hidden="true">↗</span>
          </Link>
        }
        platformVersion={catalog.reactVersion}
      >
        <div className="catalog-toolbar">
          <div>
            <strong>{catalog.componentCount} components</strong>
            <span>
              {" "}
              · @dechasaejara/react v{catalog.reactVersion}
            </span>
          </div>
          <span className="catalog-help">
            Updated {new Date(catalog.generatedAt).toLocaleString()}
          </span>
        </div>
        <div className="button-catalog">
          {catalog.components.map((component) => (
            <Card className="catalog-card" key={component.slug}>
              <div className="catalog-card-heading">
                <div>
                  <Tag
                    tone={
                      component.maturity === "stable"
                        ? "green"
                        : component.maturity === "beta"
                          ? "blue"
                          : "neutral"
                    }
                  >
                    {component.maturity}
                  </Tag>
                  <h2>{component.name}</h2>
                  <p>
                    {component.description ??
                      `Stable ${component.name} primitive for React apps.`}
                  </p>
                </div>
                <span className="catalog-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <ComponentPreview name={component.name} />
              <div className="catalog-card-footer">
                <span>
                  {component.package} · since {component.since}
                </span>
                <Link href={`/components/${component.slug}`}>
                  View details <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </WorkspaceRoute>
    </AgencyProvider>
  );
}