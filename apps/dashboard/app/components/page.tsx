import Link from "next/link";
import { AgencyProvider } from "@dechasaejara/react";
import { EgmsTheme } from "@dechasaejara/brand-egms";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";
import { getDashboardCatalog } from "../../lib/catalog";

export default function ComponentsPage() {
  const catalog = getDashboardCatalog();
  const categories = catalog.designElementCategories ?? [];

  return (
    <AgencyProvider theme={EgmsTheme}>
      <WorkspaceRoute
        title="Components"
        platformVersion={catalog.reactVersion}
        variant="docs"
      >
        <div className="docs-index">
          <header className="docs-index-header">
            <h1>Components</h1>
            <p>
              Design elements from @dechasaejara/react, grouped by category.
              Open a component for live examples and usage code.
            </p>
            <p className="catalog-help" style={{ marginTop: 12 }}>
              {catalog.componentCount} components · v{catalog.reactVersion} ·
              updated {new Date(catalog.generatedAt).toLocaleString()}
            </p>
          </header>

          {categories.map((category) => (
            <section
              key={category.id}
              className="docs-index-category"
              aria-labelledby={`category-${category.id}`}
            >
              <h2 id={`category-${category.id}`}>{category.label}</h2>
              <ul className="docs-index-list">
                {category.components.map((component) => (
                  <li className="docs-index-item" key={component.slug}>
                    <Link href={`/components/${component.slug}`}>
                      <span className="docs-index-name">{component.name}</span>
                      <span className="docs-index-desc">
                        {component.description ??
                          `Stable ${component.name} primitive for React apps.`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </WorkspaceRoute>
    </AgencyProvider>
  );
}
