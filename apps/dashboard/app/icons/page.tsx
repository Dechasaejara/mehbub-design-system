"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Inline,
  NavIcon,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const ICONS = [
  "grid",
  "box",
  "palette",
  "layers",
  "file",
  "edit",
  "tag",
  "chart",
  "table",
  "users",
  "settings",
  "sparkles",
  "sliders",
  "product",
  "record",
  "line",
] as const;

export default function IconsPage() {
  return (
    <WorkspaceRoute
      title="Icons"
      eyebrow="FORMS & ICONS"
      description="Shell navigation icons used by the modern (Mehbub) sidebar."
    >
      <Card variant="outlined" padding="md">
        <CardHeader>
          <CardTitle>Nav icon set</CardTitle>
          <CardDescription>
            Stroke icons inherit `--text-primary` / `--text-muted` for mode
            parity.
          </CardDescription>
        </CardHeader>
        <div className="mehbub-icon-grid">
          {ICONS.map((name) => (
            <Stack key={name} gap="xs" className="mehbub-icon-tile">
              <Inline gap="sm" align="center" justify="center">
                <span className="mehbub-icon-preview">
                  <NavIcon name={name} />
                </span>
              </Inline>
              <code>{name}</code>
            </Stack>
          ))}
        </div>
      </Card>
    </WorkspaceRoute>
  );
}
