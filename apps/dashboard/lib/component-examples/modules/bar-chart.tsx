"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { BarChart } from "@dechasaejara/react";

const SAMPLE_DATA = [
  { label: "Forms", value: 11, tone: "primary" as const },
  { label: "Layout", value: 9, tone: "primary" as const },
  { label: "Data", value: 8, tone: "success" as const },
  { label: "Feedback", value: 7, tone: "warning" as const },
  { label: "Nav", value: 5, tone: "neutral" as const },
];

export const barChartSections: ComponentExampleSection[] = [
  {
    id: "vertical",
    title: "Vertical bars",
    description: "Compare category totals using active theme tokens.",
    colSpan: 2,
    examples: [
      {
        id: "bar-chart-vertical",
        code: importCode(
          "BarChart",
          `export default function Example() {\n  return (\n    <BarChart\n      data={[\n        { label: "Forms", value: 11, tone: "primary" },\n        { label: "Layout", value: 9, tone: "primary" },\n        { label: "Data", value: 8, tone: "success" },\n        { label: "Feedback", value: 7, tone: "warning" },\n        { label: "Nav", value: 5, tone: "neutral" },\n      ]}\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <BarChart data={SAMPLE_DATA} ariaLabel="Components by category" />
          </div>
        ),
      },
    ],
  },
  {
    id: "horizontal",
    title: "Horizontal bars",
    description: "Readable progress-style rankings for longer labels.",
    colSpan: 1,
    examples: [
      {
        id: "bar-chart-horizontal",
        code: importCode(
          "BarChart",
          `export default function Example() {\n  return <BarChart orientation="horizontal" data={data} />;\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <BarChart
              orientation="horizontal"
              data={SAMPLE_DATA}
              ariaLabel="Horizontal category breakdown"
            />
          </div>
        ),
      },
    ],
  },
];
