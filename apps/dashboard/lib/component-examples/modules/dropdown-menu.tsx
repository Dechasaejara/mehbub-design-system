"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@dechasaejara/react";

export const dropdownMenuSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Reveal a list of choices or actions on click.",
      examples: [
        {
          id: "dropdown-default",
          code: importCode(
            "DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem",
            `export default function Example() {\n  return (\n    <DropdownMenu>\n      <DropdownMenuTrigger>Choose action</DropdownMenuTrigger>\n      <DropdownMenuContent>\n        <DropdownMenuItem>Edit</DropdownMenuItem>\n        <DropdownMenuItem>Duplicate</DropdownMenuItem>\n      </DropdownMenuContent>\n    </DropdownMenu>\n  );\n}`,
          ),
          render: (
            <DropdownMenu>
              <DropdownMenuTrigger>Choose action</DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ),
        },
      ],
    },
];
