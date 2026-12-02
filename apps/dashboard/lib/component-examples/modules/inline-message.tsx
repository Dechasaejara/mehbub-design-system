"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { InlineMessage } from "@dechasaejara/react";

export const inlineMessageSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "inline-message-default",
          code: importCode(
            "InlineMessage",
            `export default function Example() {\n  return (\n    <InlineMessage tone="success">Changes are ready to publish.</InlineMessage>\n  );\n}`,
          ),
          render: (
            <InlineMessage tone="success">
              Changes are ready to publish.
            </InlineMessage>
          ),
        },
      ],
    },
];
