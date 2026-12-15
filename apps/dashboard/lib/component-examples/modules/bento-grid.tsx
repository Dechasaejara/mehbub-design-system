"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { BentoGrid, BentoItem } from "@dechasaejara/react";

export const bentoGridSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Asymmetric three-column tiles for dashboards and feature overviews. Tiles collapse to one column on small screens.",
    examples: [
      {
        id: "bento-default",
        title: "Overview tiles",
        code: importCode(
          "BentoGrid",
          `import { BentoItem } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <BentoGrid>\n      <BentoItem colSpan={2}>Revenue this month</BentoItem>\n      <BentoItem>Open tickets</BentoItem>\n      <BentoItem colSpan={3}>Release checklist</BentoItem>\n    </BentoGrid>\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <BentoGrid>
              <BentoItem colSpan={2}>Revenue this month</BentoItem>
              <BentoItem>Open tickets</BentoItem>
              <BentoItem colSpan={3}>Release checklist</BentoItem>
            </BentoGrid>
          </div>
        ),
      },
    ],
  },
];
