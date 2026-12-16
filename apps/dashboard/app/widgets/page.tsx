"use client";

import {
  Badge,
  Button,
  CaptionText,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Inline,
  NavIcon,
  PageStat,
  ProgressIndicator,
  Sparkline,
  Stack,
  Tag,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const widgets = [
  {
    title: "Orders",
    value: "1,284",
    delta: "+4.2%",
    tone: "green" as const,
    icon: "box",
    iconTone: "success" as const,
    spark: [4, 6, 5, 8, 7, 9, 11, 10, 12, 14],
  },
  {
    title: "Refunds",
    value: "36",
    delta: "-1.1%",
    tone: "amber" as const,
    icon: "alert",
    iconTone: "warning" as const,
    spark: [8, 7, 9, 6, 5, 7, 4, 5, 3, 4],
  },
  {
    title: "Conversion",
    value: "3.8%",
    delta: "+0.4%",
    tone: "blue" as const,
    icon: "chart",
    iconTone: undefined,
    spark: [2, 3, 3, 4, 3, 5, 4, 6, 5, 7],
  },
  {
    title: "Support SLA",
    value: "92%",
    delta: "On track",
    tone: "green" as const,
    icon: "shield",
    iconTone: "success" as const,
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
        <div className="mehbub-widget-grid">
          {widgets.map((widget) => (
            <Card key={widget.title} variant="outlined" padding="md">
              <Inline gap="sm" align="start" justify="between">
                <Stack gap="xs">
                  <CaptionText>{widget.title}</CaptionText>
                  <PageStat label={widget.title} value={widget.value} />
                  <Tag size="sm" tone={widget.tone}>
                    {widget.delta}
                  </Tag>
                </Stack>
                <span
                  className={
                    widget.iconTone
                      ? `mehbub-kpi-icon mehbub-kpi-icon--${widget.iconTone}`
                      : "mehbub-kpi-icon"
                  }
                  aria-hidden
                >
                  <NavIcon name={widget.icon} />
                </span>
              </Inline>
              <div style={{ marginTop: "0.75rem" }}>
                <Sparkline values={widget.spark} />
              </div>
            </Card>
          ))}
        </div>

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
