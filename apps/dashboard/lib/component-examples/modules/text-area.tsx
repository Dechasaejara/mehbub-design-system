"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { TextArea } from "@dechasaejara/react";

export const textAreaSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Multi-line input for notes, descriptions, and longer free text. Pair with a label and a hint so users know what to write.",
    examples: [
      {
        id: "textarea-default",
        title: "With label and hint",
        code: importCode(
          "TextArea",
          `export default function Example() {\n  return (\n    <TextArea\n      label="Project notes"\n      hint="Visible to everyone on the team."\n      placeholder="Describe the goal..."\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <TextArea
              label="Project notes"
              hint="Visible to everyone on the team."
              placeholder="Describe the goal..."
            />
          </div>
        ),
      },
    ],
  },
  {
    id: "variants",
    title: "Variants and states",
    description:
      "Filled and subtle surfaces suit dense forms. Show validation errors inline next to the field.",
    examples: [
      {
        id: "textarea-filled",
        title: "Filled",
        code: importCode(
          "TextArea",
          `export default function Example() {\n  return <TextArea variant="filled" label="Summary" />;\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <TextArea variant="filled" label="Summary" />
          </div>
        ),
      },
      {
        id: "textarea-error",
        title: "Error",
        code: importCode(
          "TextArea",
          `export default function Example() {\n  return (\n    <TextArea\n      label="Bio"\n      defaultValue="A very long biography that goes past the limit."\n      error="Bio must be under 280 characters."\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <TextArea
              label="Bio"
              defaultValue="A very long biography that goes past the limit."
              error="Bio must be under 280 characters."
            />
          </div>
        ),
      },
      {
        id: "textarea-resize",
        title: "Fixed size",
        code: importCode(
          "TextArea",
          `export default function Example() {\n  return <TextArea label="Reason" resize="none" rows={3} />;\n}`,
        ),
        render: (
          <div className="detail-demo-field">
            <TextArea label="Reason" resize="none" rows={3} />
          </div>
        ),
      },
    ],
  },
];
