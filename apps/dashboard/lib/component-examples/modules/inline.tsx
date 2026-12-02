"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Inline, Tag, Badge } from "@dechasaejara/react";

export const inlineSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "inline-default",
          code: importCode(
            "Inline, Tag, Badge",
            `export default function Example() {\n  return (\n    <Inline gap={2}>\n      <Tag tone="green">Active</Tag>\n      <Badge value={3} tone="info" />\n    </Inline>\n  );\n}`,
          ),
          render: (
            <Inline gap={2}>
              <Tag tone="green">Active</Tag>
              <Badge value={3} tone="info" />
            </Inline>
          ),
        },
      ],
    },
];
