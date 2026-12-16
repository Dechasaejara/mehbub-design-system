"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Stack,
} from "@dechasaejara/react";
import { NotFoundLayout } from "../../_components/StatusPages";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

/**
 * Layout page studio — 404 / not-found composition using Mehbub primitives.
 */
export default function NotFoundLayoutPage() {
  return (
    <WorkspaceRoute
      title="404 Not Found"
      breadcrumb={[{ label: "Pages" }, { label: "404 Not Found" }]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-pages">
        <Card
          variant="outlined"
          padding="md"
          className="detail-card mehbub-element-card"
        >
          <CardHeader>
            <CardTitle className="mehbub-element-title">
              Not found layout
            </CardTitle>
            <CardDescription>
              Full-page composition for missing routes. Pair with Next.js{" "}
              <code>not-found.tsx</code> in product apps.
            </CardDescription>
          </CardHeader>
          <div className="mehbub-page-stage">
            <NotFoundLayout
              code="404"
              title="That page isn’t here"
              description="The address may be out of date, or the page may have moved."
              actionHref="/"
              actionLabel="Return to brand library"
            />
          </div>
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
