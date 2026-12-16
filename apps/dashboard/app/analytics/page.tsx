"use client";

import {
  BarChart,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DonutChart,
  Inline,
  PageStat,
  PageStatGrid,
  Sparkline,
  Stack,
  Tag,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const trend = [18, 22, 19, 27, 31, 29, 36, 40, 38, 45];
const bars = [
  { label: "W1", value: 32 },
  { label: "W2", value: 41 },
  { label: "W3", value: 38 },
  { label: "W4", value: 52 },
  { label: "W5", value: 61 },
  { label: "W6", value: 57 },
];
const mix = [
  { label: "Product", value: 44 },
  { label: "Marketing", value: 28 },
  { label: "Ops", value: 18 },
  { label: "Other", value: 10 },
];

export default function AnalyticsPage() {
  return (
    <WorkspaceRoute
      title="Analytics"
      eyebrow="MAIN"
      description="Modern (Mehbub) analytics canvas with trend, mix, and weekly bars."
    >
      <Stack gap="lg">
        <PageStatGrid>
          <Card variant="outlined" padding="md">
            <PageStat label="Sessions" value="84.2k" />
            <Tag size="sm" tone="green">
              +9.4%
            </Tag>
            <Sparkline values={trend} tone="primary" />
          </Card>
          <Card variant="outlined" padding="md">
            <PageStat label="Bounce rate" value="31.2%" />
            <Tag size="sm" tone="amber">
              -1.8%
            </Tag>
            <Sparkline values={[40, 38, 36, 35, 34, 33, 32, 31, 31, 31]} />
          </Card>
          <Card variant="outlined" padding="md">
            <PageStat label="Avg. duration" value="4m 12s" />
            <Tag size="sm" tone="blue">
              +22s
            </Tag>
            <Sparkline values={[2, 2.2, 2.5, 2.8, 3.1, 3.4, 3.6, 3.9, 4.0, 4.2]} />
          </Card>
        </PageStatGrid>

        <Inline gap="md" align="start" wrap>
          <Card variant="outlined" padding="md" className="mehbub-panel-grow">
            <CardHeader>
              <CardTitle>Weekly sessions</CardTitle>
              <CardDescription>Last six weeks</CardDescription>
            </CardHeader>
            <BarChart data={bars} />
          </Card>
          <Card variant="outlined" padding="md" className="mehbub-panel-side">
            <CardHeader>
              <CardTitle>Team mix</CardTitle>
              <CardDescription>Contribution share</CardDescription>
            </CardHeader>
            <DonutChart data={mix} />
          </Card>
        </Inline>
      </Stack>
    </WorkspaceRoute>
  );
}
