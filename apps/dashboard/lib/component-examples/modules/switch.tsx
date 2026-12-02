"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Switch } from "@dechasaejara/react";

export const switchSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Use a switch for an immediate on/off setting.",
      examples: [
        {
          id: "switch-default",
          code: importCode(
            "Switch",
            `export default function Example() {\n  return <Switch label="Enable notifications" defaultChecked />;\n}`,
          ),
          render: <Switch label="Enable notifications" defaultChecked />,
        },
      ],
    },
    {
      id: "states",
      title: "States",
      examples: [
        {
          id: "switch-disabled",
          title: "Disabled",
          code: importCode(
            "Switch",
            `export default function Example() {\n  return <Switch label="Sync offline" disabled />;\n}`,
          ),
          render: <Switch label="Sync offline" disabled />,
        },
      ],
    },
];
