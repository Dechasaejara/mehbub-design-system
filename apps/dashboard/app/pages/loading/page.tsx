"use client";

import { useState } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Inline,
  ListGridSkeleton,
  NavigationLoadingBar,
  PageLoadingState,
  RouteLoadingOverlay,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

export default function LoadingLayoutPage() {
  const [demoPending, setDemoPending] = useState(false);

  return (
    <WorkspaceRoute
      title="Loading state"
      breadcrumb={[{ label: "Pages" }, { label: "Loading state" }]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-pages">
        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">Page loading</CardTitle>
            <CardDescription>
              Centered loading indicator for first paint and route transitions.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage mehbub-page-stage--tall">
            <PageLoadingState label="Loading workspace…" />
          </div>
        </Card>

        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">
              Navigation loading
            </CardTitle>
            <CardDescription>
              Top progress bar and content overlay used by the studio shell when
              sidebar links change the route.
            </CardDescription>
          </CardHeader>
          <div
            className="mehbub-page-stage mehbub-page-stage--tall"
            style={{ position: "relative", overflow: "hidden" }}
          >
            <NavigationLoadingBar active={demoPending} />
            <Stack gap="sm" style={{ alignItems: "center" }}>
              <PageLoadingState label="Preview idle" />
              <Inline gap="sm">
                <Button
                  size="sm"
                  onClick={() => {
                    setDemoPending(true);
                    window.setTimeout(() => setDemoPending(false), 1600);
                  }}
                >
                  Preview nav loading
                </Button>
              </Inline>
            </Stack>
            <RouteLoadingOverlay
              active={demoPending}
              label="Loading page…"
            />
          </div>
        </Card>

        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">List skeleton</CardTitle>
            <CardDescription>
              Skeleton rows for tables and grids while data streams in.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <ListGridSkeleton label="Loading brands" />
          </div>
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
