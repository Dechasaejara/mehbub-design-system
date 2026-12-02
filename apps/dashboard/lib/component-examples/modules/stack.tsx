"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Stack, Button } from "@dechasaejara/react";

export const stackSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "stack-default",
          code: importCode(
            "Stack, Button",
            `export default function Example() {\n  return (\n    <Stack gap={3}>\n      <Button>Primary</Button>\n      <Button variant="secondary">Secondary</Button>\n    </Stack>\n  );\n}`,
          ),
          render: (
            <Stack gap={3}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
            </Stack>
          ),
        },
      ],
    },
];
