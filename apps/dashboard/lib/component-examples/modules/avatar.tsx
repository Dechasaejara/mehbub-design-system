"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Avatar } from "@dechasaejara/react";

export const avatarSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "avatar-default",
          code: importCode(
            "Avatar",
            `export default function Example() {\n  return <Avatar name="Amina Yusuf" />;\n}`,
          ),
          render: <Avatar name="Amina Yusuf" />,
        },
      ],
    },
];
