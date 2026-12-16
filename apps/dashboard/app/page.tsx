"use client";

import {
  Badge,
  BarChart,
  Button,
  CaptionText,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DonutChart,
  Inline,
  NavIcon,
  PageStat,
  ProgressIndicator,
  Sparkline,
  Stack,
  Tag,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../lib/catalog";
import { WorkspaceRoute } from "./_components/WorkspaceRoute";

const sparkSales = [12, 18, 14, 22, 19, 28, 24, 31, 27, 35];
const sparkUsers = [8, 9, 11, 10, 14, 13, 16, 18, 17, 21];
const barData = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 58 },
  { label: "Wed", value: 51 },
  { label: "Thu", value: 67 },
  { label: "Fri", value: 74 },
  { label: "Sat", value: 48 },
  { label: "Sun", value: 39 },
];
const donutData = [
  { label: "Direct", value: 38 },
  { label: "Organic", value: 27 },
  { label: "Referral", value: 21 },
  { label: "Social", value: 14 },
];

export default function DashboardPage() {
  const catalog = getDashboardCatalog();
  const kpis = [
    {
      title: "Total sales",
      value: "$48.2k",
      delta: "+12.4%",
      tone: "green" as const,
      icon: "chart",
      iconTone: "success" as const,
      spark: sparkSales,
    },
    {
      title: "Active users",
      value: "12,480",
      delta: "+8.1%",
      tone: "blue" as const,
      icon: "users",
      iconTone: undefined,
      spark: sparkUsers,
    },
    {
      title: "Components",
      value: String(catalog.componentCount),
      delta: "Stable",
      tone: "green" as const,
      icon: "box",
      iconTone: "success" as const,
      spark: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    },
    {
      title: "Release readiness",
      value: "78%",
      delta: "In progress",
      tone: "amber" as const,
      icon: "layers",
      iconTone: "warning" as const,
      spark: [40, 48, 52, 58, 62, 66, 70, 74, 76, 78],
    },
  ];

  return (
    <WorkspaceRoute
      title="Dashboard"
      eyebrow="MAIN"
      description="Modern (Mehbub) default overview with KPI cards, weekly activity, and traffic mix."
      platformVersion={catalog.reactVersion}
      actions={
        <>
          <Button variant="secondary" size="sm">
            Export
          </Button>
          <Button size="sm">New report</Button>
        </>
      }
    >
      <Stack gap="lg">
        <div className="mehbub-widget-grid">
          {kpis.map((kpi) => (
            <Card key={kpi.title} variant="outlined" padding="md">
              <Inline gap="sm" align="start" justify="between">
                <Stack gap="xs">
                  <CaptionText>{kpi.title}</CaptionText>
                  <PageStat label={kpi.title} value={kpi.value} />
                  <Tag size="sm" tone={kpi.tone}>
                    {kpi.delta}
                  </Tag>
                </Stack>
                <span
                  className={
                    kpi.iconTone
                      ? `mehbub-kpi-icon mehbub-kpi-icon--${kpi.iconTone}`
                      : "mehbub-kpi-icon"
                  }
                  aria-hidden
                >
                  <NavIcon name={kpi.icon} />
                </span>
              </Inline>
              <div style={{ marginTop: "0.75rem" }}>
                <Sparkline values={kpi.spark} />
              </div>
            </Card>
          ))}
        </div>

        <Inline gap="md" align="start" wrap>
          <Card variant="outlined" padding="md" className="mehbub-panel-grow">
            <CardHeader>
              <CardTitle>Weekly activity</CardTitle>
              <CardDescription>Sessions across the last 7 days</CardDescription>
            </CardHeader>
            <BarChart data={barData} />
          </Card>
          <Card variant="outlined" padding="md" className="mehbub-panel-side">
            <CardHeader>
              <Inline gap="sm" align="center" justify="between">
                <div>
                  <CardTitle>Traffic sources</CardTitle>
                  <CardDescription>Channel mix this week</CardDescription>
                </div>
                <Badge tone="success" value="Live" />
              </Inline>
            </CardHeader>
            <DonutChart data={donutData} />
            <div style={{ marginTop: "1rem" }}>
              <CaptionText>Goal completion</CaptionText>
              <ProgressIndicator value={78} />
            </div>
          </Card>
        </Inline>
      </Stack>
    </WorkspaceRoute>
  );
}
