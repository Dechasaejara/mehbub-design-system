"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Dialog, DialogContent, DialogTrigger, Button } from "@dechasaejara/react";

export const dialogSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description:
        "Use Dialog to focus attention on a confirmation or critical task above the main page.",
      examples: [
        {
          id: "dialog-default",
          code: importCode(
            "Dialog, DialogTrigger, DialogContent, Button",
            `export default function Example() {\n  return (\n    <Dialog>\n      <DialogTrigger>Open dialog</DialogTrigger>\n      <DialogContent\n        title="Confirm publish"\n        description="This will make the brand package available to consumers."\n      >\n        <Button size="sm">Publish now</Button>\n      </DialogContent>\n    </Dialog>\n  );\n}`,
          ),
          render: (
            <Dialog>
              <DialogTrigger>Open dialog</DialogTrigger>
              <DialogContent
                title="Confirm publish"
                description="This will make the brand package available to consumers."
              >
                <Button size="sm">Publish now</Button>
              </DialogContent>
            </Dialog>
          ),
        },
      ],
    },
];
