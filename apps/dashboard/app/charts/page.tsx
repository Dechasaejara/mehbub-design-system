"use client";

import {
  BarChart,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DonutChart,
  Inline,
  Sparkline,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const bars = [
  { label: "Jan", value: 28 },
  { label: "Feb", value: 34 },
  { label: "Mar", value: 31 },
  { label: "Apr", value: 44 },
  { label: "May", value: 49 },
  { label: "Jun", value: 53 },
];
const donut = [
  { label: "Desktop", value: 52 },
  { label: "Mobile", value: 35 },
  { label: "Tablet", value: 13 },
];

export default function ChartsPage() {
  return (
    <WorkspaceRoute
      title="Charts"
      eyebrow="CHARTS & TABLES"
      description="Modern (Mehbub) charts canvas using BarChart, DonutChart, and Sparkline."
    >
      <Stack gap="lg">
        <Inline gap="md" align="start" wrap>
          <Card variant="outlined" padding="md" className="mehbub-panel-grow">
            <CardHeader>
              <CardTitle>Revenue trend</CardTitle>
              <CardDescription>First half of the year</CardDescription>
            </CardHeader>
            <BarChart data={bars} />
          </Card>
          <Card variant="outlined" padding="md" className="mehbub-panel-side">
            <CardHeader>
              <CardTitle>Device split</CardTitle>
              <CardDescription>Visits by device</CardDescription>
            </CardHeader>
            <DonutChart data={donut} />
          </Card>
        </Inline>
        <Card variant="outlined" padding="md">
          <CardHeader>
            <CardTitle>Live sparkline</CardTitle>
            <CardDescription>Compact trend signal</CardDescription>
          </CardHeader>
          <Sparkline values={[8, 10, 9, 13, 12, 16, 15, 18, 21, 20]} />
        </Card>
      </Stack>
    </WorkspaceRoute>
  );
}
