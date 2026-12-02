"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Card, CardFooter, CardHeader, CardTitle, Button } from "@dechasaejara/react";

export const cardSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description: "Use Card to group related content, media, and actions into a scannable container.",
      examples: [
        {
          id: "card-default",
          code: importCode(
            "Card, CardFooter, CardHeader, CardTitle, Button",
            `export default function Example() {\n  return (\n    <Card>\n      <CardHeader>\n        <CardTitle>Workspace summary</CardTitle>\n      </CardHeader>\n      <p>Grouped content and actions in one surface.</p>\n      <CardFooter>\n        <Button size="sm">Open</Button>\n      </CardFooter>\n    </Card>\n  );\n}`,
          ),
          render: (
            <Card>
              <CardHeader>
                <CardTitle>Workspace summary</CardTitle>
              </CardHeader>
              <p>Grouped content and actions in one surface.</p>
              <CardFooter>
                <Button size="sm">Open</Button>
              </CardFooter>
            </Card>
          ),
        },
      ],
    },
];
