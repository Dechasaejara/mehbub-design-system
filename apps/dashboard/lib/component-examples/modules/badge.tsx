"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Badge, Inline } from "@dechasaejara/react";

export const badgeSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "badge-default",
          code: importCode(
            "Badge, Inline",
            `export default function Example() {\n  return (\n    <Inline gap={2}>\n      <Badge value={12} tone="info" />\n      <Badge dot label="New updates" tone="success" />\n    </Inline>\n  );\n}`,
          ),
          render: (
            <Inline gap={2}>
              <Badge value={12} tone="info" />
              <Badge dot label="New updates" tone="success" />
            </Inline>
          ),
        },
      ],
    },
];
