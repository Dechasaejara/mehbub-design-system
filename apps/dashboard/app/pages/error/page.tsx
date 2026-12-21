"use client";

import { useState } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  PageErrorState,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

export default function ErrorLayoutPage() {
  const [retries, setRetries] = useState(0);

  return (
    <WorkspaceRoute
      title="Error state"
      breadcrumb={[{ label: "Pages" }, { label: "Error state" }]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-pages">
        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">Page error</CardTitle>
            <CardDescription>
              Full-page failure with optional details and retry. Built on{" "}
              <code>PageErrorState</code>.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <PageErrorState
              error={{
                title: "Couldn’t load brands",
                message:
                  "The brand registry request failed. Check your network connection and try again.",
                details: [
                  "GET /api/brands returned 503",
                  `Retry attempts: ${retries}`,
                ],
              }}
              onRetry={() => setRetries((n) => n + 1)}
            />
          </div>
        </Card>

        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">
              Permission denied
            </CardTitle>
            <CardDescription>
              Same layout pattern for auth / access failures.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <PageErrorState
              error={{
                title: "You don’t have access",
                message:
                  "This workspace requires publisher permissions. Ask an admin to grant access.",
              }}
              retryLabel="Request access"
              onRetry={() => undefined}
            />
            <div style={{ marginTop: "0.75rem" }}>
              <Button variant="ghost" size="sm">
                Back to brand library
              </Button>
            </div>
          </div>
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
