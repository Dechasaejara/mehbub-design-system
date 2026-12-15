"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { DonutChart } from "@dechasaejara/react";

export const donutChartSections: ComponentExampleSection[] = [
  {
    id: "breakdown",
    title: "Maturity breakdown",
    description: "Proportional ring chart with center summary and legend.",
    colSpan: 3,
    examples: [
      {
        id: "donut-chart-default",
        code: importCode(
          "DonutChart",
          `export default function Example() {\n  return (\n    <DonutChart\n      centerLabel="Components"\n      data={[\n        { label: "Stable", value: 28, tone: "success" },\n        { label: "Beta", value: 14, tone: "primary" },\n      ]}\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <DonutChart
              centerLabel="Components"
              data={[
                { label: "Stable", value: 28, tone: "success" },
                { label: "Beta", value: 14, tone: "primary" },
              ]}
            />
          </div>
        ),
      },
    ],
  },
];
