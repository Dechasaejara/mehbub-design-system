"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { DateField } from "@dechasaejara/react";

export const dateFieldSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Native date input with a consistent frame. Values use the ISO format YYYY-MM-DD.",
    examples: [
      {
        id: "datefield-default",
        title: "Clearable",
        code: importCode(
          "DateField",
          `export default function Example() {\n  return (\n    <DateField\n      label="Start date"\n      defaultValue="2026-12-15"\n      hint="Format: YYYY-MM-DD"\n      clearable\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <DateField
              label="Start date"
              defaultValue="2026-12-15"
              hint="Format: YYYY-MM-DD"
              clearable
            />
          </div>
        ),
      },
    ],
  },
  {
    id: "variants",
    title: "Variants and states",
    description:
      "Use filled inside dense forms and show date errors next to the field.",
    examples: [
      {
        id: "datefield-filled",
        title: "Filled",
        code: importCode(
          "DateField",
          `export default function Example() {\n  return <DateField variant="filled" label="Due date" />;\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <DateField variant="filled" label="Due date" />
          </div>
        ),
      },
      {
        id: "datefield-error",
        title: "Error",
        code: importCode(
          "DateField",
          `export default function Example() {\n  return (\n    <DateField\n      label="End date"\n      defaultValue="2026-12-01"\n      error="End date must be after the start date."\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <DateField
              label="End date"
              defaultValue="2026-12-01"
              error="End date must be after the start date."
            />
          </div>
        ),
      },
    ],
  },
];
