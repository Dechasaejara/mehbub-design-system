"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { Sparkline } from "@dechasaejara/react";

export const sparklineSections: ComponentExampleSection[] = [
  {
    id: "trend",
    title: "Release growth trend",
    description: "Compact trend line with soft token-tinted fill.",
    colSpan: 3,
    examples: [
      {
        id: "sparkline-default",
        code: importCode(
          "Sparkline",
          `export default function Example() {\n  return (\n    <Sparkline\n      values={[12, 18, 25, 31, 39, 42]}\n      labels={["v0.2", "v0.3", "v0.4", "v0.5", "v0.6", "v0.7"]}\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Sparkline
              values={[12, 18, 25, 31, 39, 42]}
              labels={["v0.2", "v0.3", "v0.4", "v0.5", "v0.6", "v0.7"]}
              ariaLabel="Component release growth"
            />
          </div>
        ),
      },
    ],
  },
];
