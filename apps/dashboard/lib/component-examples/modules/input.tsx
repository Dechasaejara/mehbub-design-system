"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Input } from "@dechasaejara/react";

export const inputSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description:
        "Provide a visible label whenever possible. Use hint for guidance and error for validation failures.",
      examples: [
        {
          id: "input-default",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input\n      id="email"\n      label="Work email"\n      type="email"\n      placeholder="you@company.com"\n      hint="Use the address connected to your account."\n    />\n  );\n}`,
          ),
          render: (
            <Input
              id="email-default"
              label="Work email"
              type="email"
              placeholder="you@company.com"
              hint="Use the address connected to your account."
            />
          ),
        },
      ],
    },
    {
      id: "states",
      title: "States",
      examples: [
        {
          id: "input-error",
          title: "Error",
          description: "Error marks the field invalid and announces the message.",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input\n      id="email"\n      label="Work email"\n      type="email"\n      error="Enter a valid email address."\n    />\n  );\n}`,
          ),
          render: (
            <Input
              id="email-error"
              label="Work email"
              type="email"
              error="Enter a valid email address."
            />
          ),
        },
        {
          id: "input-disabled",
          title: "Disabled",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input id="team" label="Team" value="Design systems" disabled />\n  );\n}`,
          ),
          render: (
            <Input id="team-disabled" label="Team" value="Design systems" disabled />
          ),
        },
      ],
    },
];
