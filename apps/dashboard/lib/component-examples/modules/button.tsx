"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Button } from "@dechasaejara/react";

export const buttonSections: ComponentExampleSection[] = [
    {
      id: "default",
      title: "Default",
      description:
        "Use a button for an action. The default appearance is the primary call to action in the area.",
      examples: [
        {
          id: "button-default",
          code: importCode("Button", `export default function Example() {\n  return <Button>Save draft</Button>;\n}`),
          render: <Button>Save draft</Button>,
        },
      ],
    },
    {
      id: "appearance",
      title: "Appearance",
      description:
        "Choose primary for the main action, secondary for supporting actions, tertiary for quiet actions, and ghost for low emphasis.",
      examples: [
        {
          id: "button-primary",
          title: "Primary",
          description: "Use for the most important action on the page or in a group.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="primary">Publish</Button>;\n}`,
          ),
          render: <Button variant="primary">Publish</Button>,
        },
        {
          id: "button-secondary",
          title: "Secondary",
          description: "Use for supporting actions that sit beside a primary control.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="secondary">Cancel</Button>;\n}`,
          ),
          render: <Button variant="secondary">Cancel</Button>,
        },
        {
          id: "button-tertiary",
          title: "Tertiary",
          description: "Use when the action should remain visible without competing for attention.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="tertiary">View details</Button>;\n}`,
          ),
          render: <Button variant="tertiary">View details</Button>,
        },
        {
          id: "button-ghost",
          title: "Ghost",
          description: "Use in dense toolbars or when surrounding context makes the control obvious.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="ghost">More options</Button>;\n}`,
          ),
          render: <Button variant="ghost">More options</Button>,
        },
      ],
    },
    {
      id: "states",
      title: "States",
      description: "Buttons support disabled and loading states while keeping label stability.",
      examples: [
        {
          id: "button-disabled",
          title: "Disabled",
          description: "Disable when the action is unavailable in the current context.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button disabled>Save draft</Button>;\n}`,
          ),
          render: <Button disabled>Save draft</Button>,
        },
        {
          id: "button-loading",
          title: "Loading",
          description: "Loading disables activation and announces busy status.",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button loading>Publish</Button>;\n}`,
          ),
          render: <Button loading>Publish</Button>,
        },
      ],
    },
    {
      id: "material",
      title: "Glass and material",
      description:
        "Liquid glass controls for overlays and rich backdrops. Use glass for standard controls, clear on busy media, tinted for accent wash, and destructive for irreversible actions.",
      examples: [
        {
          id: "button-glass",
          title: "Glass",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="glass">Overlay action</Button>;\n}`,
          ),
          render: <Button variant="glass">Overlay action</Button>,
        },
        {
          id: "button-clear",
          title: "Clear",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="clear">Clear</Button>;\n}`,
          ),
          render: <Button variant="clear">Clear</Button>,
        },
        {
          id: "button-tinted",
          title: "Tinted",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="tinted">Filter</Button>;\n}`,
          ),
          render: <Button variant="tinted">Filter</Button>,
        },
        {
          id: "button-destructive",
          title: "Destructive",
          code: importCode(
            "Button",
            `export default function Example() {\n  return <Button variant="destructive">Delete</Button>;\n}`,
          ),
          render: <Button variant="destructive">Delete</Button>,
        },
      ],
    },
];
