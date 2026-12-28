"use client";

import {
  Badge,
  Banner,
  Button,
  CaptionText,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Inline,
  KpiWidget,
  KpiWidgetGrid,
  Meter,
  NavIcon,
  ProgressIndicator,
  Stack,
  Stat,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const widgets = [
  {
    title: "Orders",
    value: "1,284",
    delta: "+4.2%",
    trend: "up" as const,
    icon: "box",
    tone: "success" as const,
    spark: [4, 6, 5, 8, 7, 9, 11, 10, 12, 14],
  },
  {
    title: "Refunds",
    value: "36",
    delta: "-1.1%",
    trend: "down" as const,
    icon: "alert",
    tone: "warning" as const,
    spark: [8, 7, 9, 6, 5, 7, 4, 5, 3, 4],
  },
  {
    title: "Conversion",
    value: "3.8%",
    delta: "+0.4%",
    trend: "up" as const,
    icon: "chart",
    tone: "primary" as const,
    spark: [2, 3, 3, 4, 3, 5, 4, 6, 5, 7],
  },
  {
    title: "Support SLA",
    value: "92%",
    delta: "On track",
    trend: "neutral" as const,
    icon: "shield",
    tone: "success" as const,
    spark: [70, 74, 78, 80, 82, 85, 88, 90, 91, 92],
  },
];

export default function WidgetsPage() {
  return (
    <WorkspaceRoute
      title="Widgets"
      eyebrow="WIDGETS"
      description="Mehbub-style KPI widget row with tinted icons, deltas, and sparklines."
    >
      <Stack gap="lg">
        <KpiWidgetGrid>
          {widgets.map((widget) => (
            <KpiWidget
              key={widget.title}
              label={widget.title}
              value={widget.value}
              change={widget.delta}
              trend={widget.trend}
              tone={widget.tone}
              icon={<NavIcon name={widget.icon} />}
              sparkline={widget.spark}
            />
          ))}
        </KpiWidgetGrid>

        <Banner title="Library preview">
          Style, mode, and brand color update these widgets from the top bar.
        </Banner>
        <Inline gap="md" wrap>
          <Stat label="Revenue" value="$48.2k" delta="+12%" tone="up" />
          <Stat label="Refunds" value="32" delta="-3%" tone="down" />
          <Meter label="Storage" value={64} />
        </Inline>

        <Inline gap="md" align="start" wrap>
          <Card variant="outlined" padding="md" className="mehbub-panel-grow">
            <CardHeader>
              <CardTitle>Project health</CardTitle>
              <CardDescription>Delivery milestones this sprint</CardDescription>
            </CardHeader>
            <Stack gap="md">
              <div>
                <Inline gap="sm" align="center" justify="between">
                  <CaptionText>Design tokens</CaptionText>
                  <Badge tone="success" value="Done" />
                </Inline>
                <ProgressIndicator value={100} />
              </div>
              <div>
                <Inline gap="sm" align="center" justify="between">
                  <CaptionText>Shell layout</CaptionText>
                  <Badge tone="success" value="Done" />
                </Inline>
                <ProgressIndicator value={100} />
              </div>
              <div>
                <Inline gap="sm" align="center" justify="between">
                  <CaptionText>Studio pages</CaptionText>
                  <Badge value="In progress" />
                </Inline>
                <ProgressIndicator value={72} />
              </div>
            </Stack>
          </Card>
          <Card variant="outlined" padding="md" className="mehbub-panel-side">
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
              <CardDescription>Common studio shortcuts</CardDescription>
            </CardHeader>
            <Stack gap="sm">
              <Button fullWidth variant="secondary">
                Open brand library
              </Button>
              <Button fullWidth variant="secondary">
                Download tokens
              </Button>
              <Button fullWidth>Create report</Button>
            </Stack>
          </Card>
        </Inline>
      </Stack>
    </WorkspaceRoute>
  );
}
