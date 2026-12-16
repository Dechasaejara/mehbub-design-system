"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  GridCol,
  LayoutGrid,
  Stack,
  Tag,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

export default function LayoutsPage() {
  return (
    <WorkspaceRoute
      title="Layouts"
      eyebrow="LAYOUT KIT"
      description="Reusable WorkspacePage chrome and responsive 12-column LayoutGrid for client apps."
      breadcrumb={[{ label: "Pages" }, { label: "Layouts" }]}
    >
      <Stack gap="lg">
        <Card variant="outlined" padding="md">
          <CardHeader>
            <CardTitle>Responsive LayoutGrid</CardTitle>
            <CardDescription>
              Base <code>span</code> plus <code>sm</code> / <code>md</code> /{" "}
              <code>lg</code> / <code>xl</code> breakpoints.
            </CardDescription>
          </CardHeader>
          <LayoutGrid gap="md" className="mehbub-layout-demo-grid">
            <GridCol span={12} md={8} lg={6}>
              <div className="mehbub-layout-demo-cell">
                <Tag size="sm" tone="blue">
                  span 12 → md 8 → lg 6
                </Tag>
                <strong>Primary column</strong>
              </div>
            </GridCol>
            <GridCol span={12} md={4} lg={3}>
              <div className="mehbub-layout-demo-cell">
                <Tag size="sm" tone="amber">
                  md 4 / lg 3
                </Tag>
                <strong>Aside</strong>
              </div>
            </GridCol>
            <GridCol span={12} md={6} lg={3}>
              <div className="mehbub-layout-demo-cell">
                <Tag size="sm" tone="green">
                  lg 3
                </Tag>
                <strong>Stat</strong>
              </div>
            </GridCol>
            <GridCol span={12} md={12} lg={12}>
              <div className="mehbub-layout-demo-cell">
                <Tag size="sm" tone="neutral">
                  full
                </Tag>
                <strong>Full-width band</strong>
              </div>
            </GridCol>
          </LayoutGrid>
        </Card>

        <Card variant="outlined" padding="md">
          <CardHeader>
            <CardTitle>Client composition</CardTitle>
            <CardDescription>
              Product apps compose <code>AppLayout</code> +{" "}
              <code>WorkspacePage</code> + <code>LayoutGrid</code>. This studio
              page already runs inside that stack via the dashboard shell.
            </CardDescription>
          </CardHeader>
          <pre className="mehbub-layout-demo-code">{`import {
  AppLayout,
  WorkspacePage,
  LayoutGrid,
  GridCol,
} from "@dechasaejara/react";

export function BrandsScreen() {
  return (
    <AppLayout brand={{ title: "Acme" }} pathname="/brands" sections={nav}>
      <WorkspacePage
        title="Brands"
        breadcrumb={[{ label: "Workspace" }, { label: "Brands" }]}
      >
        <LayoutGrid>
          <GridCol span={12} lg={8}>{/* main */}</GridCol>
          <GridCol span={12} lg={4}>{/* side */}</GridCol>
        </LayoutGrid>
      </WorkspacePage>
    </AppLayout>
  );
}
`}</pre>
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
