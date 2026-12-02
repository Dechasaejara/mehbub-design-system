"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { ProgressIndicator } from "@dechasaejara/react";

export const progressIndicatorSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Show completion status or loading activity for a process.",
      examples: [
        {
          id: "progress-default",
          code: importCode(
            "ProgressIndicator",
            `export default function Example() {\n  return (\n    <ProgressIndicator value={68} label="Release checklist progress" />\n  );\n}`,
          ),
          render: (
            <ProgressIndicator value={68} label="Release checklist progress" />
          ),
        },
      ],
    },
];
