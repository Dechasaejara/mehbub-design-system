"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AgencyProvider, Button, Card, Tag } from "@dechasaejara/react";
import { ClientAlphaTheme } from "@dechasaejara/brand-client-alpha";
import { ClientBetaTheme } from "@dechasaejara/brand-client-beta";
import type { ThemeMode } from "@dechasaejara/themes";
import { ComponentPreview } from "../_components/ComponentPreview";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";
import catalog from "../../data/catalog.json";

const themes = {
  northstar: { name: "Northstar Health", theme: ClientAlphaTheme },
  fieldnote: { name: "Fieldnote Coffee", theme: ClientBetaTheme },
};

export default function PlaygroundPage() {
  const [brand, setBrand] = useState<keyof typeof themes>("northstar");
  const [mode, setMode] = useState<ThemeMode>("light");
  const [componentName, setComponentName] = useState(
    catalog.components[0]?.name ?? "Button",
  );
  const selectedTheme = themes[brand];
  const selectedComponent = useMemo(
    () =>
      catalog.components.find((entry) => entry.name === componentName) ??
      catalog.components[0],
    [componentName],
  );

  const code = `import { ${componentName} } from "@dechasaejara/react";
import "@dechasaejara/react/styles.css";

// Render inside AgencyProvider with your brand theme.
<${componentName} />`;

  return (
    <WorkspaceRoute
      title="Playground"
      eyebrow="COMPONENTS / INTERACTIVE PREVIEW"
      description="Choose any catalog component and preview it with live brand tokens."
      actions={<Tag tone="blue">Synced from registry</Tag>}
      platformVersion={catalog.reactVersion}
    >
      <div className="playground-layout">
        <Card className="playground-controls">
          <div className="detail-section-heading">
            <div>
              <h2>Preview settings</h2>
              <p>Select component, brand, and color mode.</p>
            </div>
          </div>
          <div className="playground-field">
            <label htmlFor="playground-component">Component</label>
            <select
              id="playground-component"
              value={componentName}
              onChange={(event) => setComponentName(event.target.value)}
            >
              {catalog.components.map((component) => (
                <option key={component.slug} value={component.name}>
                  {component.name}
                </option>
              ))}
            </select>
          </div>
          <div className="playground-field">
            <label htmlFor="playground-brand">Client brand</label>
            <select
              id="playground-brand"
              value={brand}
              onChange={(event) =>
                setBrand(event.target.value as keyof typeof themes)
              }
            >
              <option value="northstar">Northstar Health</option>
              <option value="fieldnote">Fieldnote Coffee</option>
            </select>
          </div>
          <div className="playground-field">
            <span>Color mode</span>
            <div
              className="playground-segmented"
              role="group"
              aria-label="Color mode"
            >
              <button
                type="button"
                aria-pressed={mode === "light"}
                onClick={() => setMode("light")}
              >
                Light
              </button>
              <button
                type="button"
                aria-pressed={mode === "dark"}
                onClick={() => setMode("dark")}
              >
                Dark
              </button>
            </div>
          </div>
          {selectedComponent ? (
            <Link className="text-link" href={`/components/${selectedComponent.slug}`}>
              View {selectedComponent.name} docs →
            </Link>
          ) : null}
        </Card>
        <div className="playground-preview-column">
          <Card className="playground-preview">
            <div className="detail-section-heading">
              <div>
                <p className="eyebrow">LIVE PREVIEW</p>
                <h2>
                  {selectedComponent?.name ?? "Component"} · {selectedTheme.name}
                </h2>
                <p>{mode} mode</p>
              </div>
              <span
                className="preview-color-dot"
                style={{ background: selectedTheme.theme.colors.primary }}
              />
            </div>
            <AgencyProvider
              theme={selectedTheme.theme}
              mode={mode}
              style={{
                minHeight: 240,
                display: "grid",
                placeItems: "center",
                borderRadius: 10,
                marginTop: 18,
                padding: 24,
              }}
            >
              {selectedComponent ? (
                <ComponentPreview name={selectedComponent.name} />
              ) : (
                <Button>Missing catalog entry</Button>
              )}
            </AgencyProvider>
          </Card>
          <Card className="playground-code">
            <div className="detail-section-heading">
              <div>
                <h2>React usage</h2>
                <p>Copy this import pattern into consumer apps.</p>
              </div>
              <span className="code-language">TSX</span>
            </div>
            <pre>
              <code>{code}</code>
            </pre>
          </Card>
        </div>
      </div>
    </WorkspaceRoute>
  );
}