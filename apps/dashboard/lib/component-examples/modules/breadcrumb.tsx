"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Breadcrumb } from "@dechasaejara/react";

export const breadcrumbSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Show where the current page sits in the hierarchy. The last item is the current page and has no link.",
    examples: [
      {
        id: "breadcrumb-default",
        title: "Hierarchy",
        code: importCode(
          "Breadcrumb",
          `export default function Example() {\n  return (\n    <Breadcrumb\n      items={[\n        { label: "Workspace", href: "/" },\n        { label: "Components", href: "/components" },\n        { label: "Button" },\n      ]}\n    />\n  );\n}`,
        ),
        render: (
          <Breadcrumb
            items={[
              { label: "Workspace", href: "/" },
              { label: "Components", href: "/components" },
              { label: "Button" },
            ]}
          />
        ),
      },
    ],
  },
];
