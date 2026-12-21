"use client";

import {
  AdminEmptyState,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  PageEmptyState,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

export default function EmptyLayoutPage() {
  return (
    <WorkspaceRoute
      title="Empty state"
      breadcrumb={[{ label: "Pages" }, { label: "Empty state" }]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-pages">
        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">
              Page empty state
            </CardTitle>
            <CardDescription>
              Use when a view has no records yet — clear title, body, and a
              primary action.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <PageEmptyState>
              <AdminEmptyState
                title="No brands yet"
                body="Create a client brand to start previewing tokens across the studio."
              />
              <div style={{ marginTop: "1rem" }}>
                <Button size="sm">Add brand</Button>
              </div>
            </PageEmptyState>
          </div>
        </Card>

        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">
              Inline empty state
            </CardTitle>
            <CardDescription>
              Compact empty copy for panels, drawers, and filtered lists.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <AdminEmptyState
              title="No results"
              body="Try a different search term or clear filters."
            />
          </div>
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
