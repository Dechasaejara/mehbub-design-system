"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Checkbox } from "@dechasaejara/react";

export const checkboxSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Use checkboxes when people can select multiple independent options.",
      examples: [
        {
          id: "checkbox-default",
          code: importCode(
            "Checkbox",
            `export default function Example() {\n  return <Checkbox label="Send me product updates" defaultChecked />;\n}`,
          ),
          render: <Checkbox label="Send me product updates" defaultChecked />,
        },
      ],
    },
    {
      id: "states",
      title: "States",
      examples: [
        {
          id: "checkbox-disabled",
          title: "Disabled",
          code: importCode(
            "Checkbox",
            `export default function Example() {\n  return <Checkbox label="Include beta features" disabled />;\n}`,
          ),
          render: <Checkbox label="Include beta features" disabled />,
        },
      ],
    },
];
