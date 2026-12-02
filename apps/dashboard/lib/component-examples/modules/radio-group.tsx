"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Radio, RadioGroup } from "@dechasaejara/react";

export const radioGroupSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Use a radio group when only one option can be selected.",
      examples: [
        {
          id: "radio-default",
          code: importCode(
            "RadioGroup, Radio",
            `export default function Example() {\n  return (\n    <RadioGroup name="plan" defaultValue="pro" label="Plan">\n      <Radio value="starter" label="Starter" />\n      <Radio value="pro" label="Pro" />\n    </RadioGroup>\n  );\n}`,
          ),
          render: (
            <RadioGroup name="docs-plan" defaultValue="pro" label="Plan">
              <Radio value="starter" label="Starter" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        },
      ],
    },
];
