"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Tooltip, Button } from "@dechasaejara/react";

export const tooltipSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Show brief helper text on hover or keyboard focus.",
      examples: [
        {
          id: "tooltip-default",
          code: importCode(
            "Tooltip, Button",
            `export default function Example() {\n  return (\n    <Tooltip content="Helper text on hover or keyboard focus">\n      <Button variant="tertiary">Hover me</Button>\n    </Tooltip>\n  );\n}`,
          ),
          render: (
            <Tooltip content="Helper text on hover or keyboard focus">
              <Button variant="tertiary">Hover me</Button>
            </Tooltip>
          ),
        },
      ],
    },
];
