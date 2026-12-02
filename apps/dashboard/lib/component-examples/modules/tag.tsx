"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Tag } from "@dechasaejara/react";

export const tagSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "tag-default",
          code: importCode(
            "Tag",
            `export default function Example() {\n  return <Tag tone="green">Active</Tag>;\n}`,
          ),
          render: <Tag tone="green">Active</Tag>,
        },
      ],
    },
];
