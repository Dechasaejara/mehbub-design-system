"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import {
  Button,
  Inline,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@dechasaejara/react";

function SendIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

export const buttonSections: ComponentExampleSection[] = [
  {
    id: "variants",
    title: "Variants",
    description: "Different styles for different needs.",
    colSpan: 3,
    examples: [
      {
        id: "button-variants",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button variant="primary">Primary</Button>\n      <Button variant="secondary">Secondary</Button>\n      <Button variant="outline">Outline</Button>\n      <Button variant="tertiary">Tertiary</Button>\n      <Button variant="ghost">Ghost</Button>\n      <Button variant="glass">Glass</Button>\n      <Button variant="clear">Clear</Button>\n      <Button variant="tinted">Tinted</Button>\n      <Button variant="destructive">Destructive</Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center">
            <Button variant="primary" leadingIcon={<SendIcon />}>
              Primary
            </Button>
            <Button variant="secondary" leadingIcon={<SendIcon />}>
              Secondary
            </Button>
            <Button variant="outline" leadingIcon={<SendIcon />}>
              Outline
            </Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button variant="ghost" leadingIcon={<SendIcon />}>
              Ghost
            </Button>
            <Button variant="glass" leadingIcon={<SendIcon />}>
              Glass
            </Button>
            <Button variant="clear">Clear</Button>
            <Button variant="tinted">Tinted</Button>
            <Button variant="destructive" leadingIcon={<TrashIcon />}>
              Destructive
            </Button>
          </Inline>
        ),
      },
    ],
  },
  {
    id: "sizes",
    title: "Sizes",
    description: "Adjust to fit your design.",
    colSpan: 1,
    examples: [
      {
        id: "button-sizes",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button size="lg">Large</Button>\n      <Button size="md">Medium</Button>\n      <Button size="sm">Small</Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center">
            <Button size="lg" leadingIcon={<SendIcon />}>
              Large
            </Button>
            <Button size="md" variant="secondary" leadingIcon={<SendIcon />}>
              Medium
            </Button>
            <Button size="sm" variant="outline" leadingIcon={<SendIcon />}>
              Small
            </Button>
          </Inline>
        ),
      },
    ],
  },
  {
    id: "states",
    title: "States",
    description: "Interactive states and feedback.",
    colSpan: 1,
    examples: [
      {
        id: "button-states",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button>Normal</Button>\n      <Button loading>Loading</Button>\n      <Button disabled>Disabled</Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center">
            <Button>Normal</Button>
            <Button variant="secondary" loading>
              Loading
            </Button>
            <Button disabled>Disabled</Button>
          </Inline>
        ),
      },
    ],
  },
  {
    id: "icons",
    title: "With Icons",
    description: "Combine with icons.",
    colSpan: 1,
    examples: [
      {
        id: "button-icons",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button aria-label="Send"><SendIcon /></Button>\n      <Button variant="secondary" aria-label="Favorite"><HeartIcon /></Button>\n      <Button variant="outline" aria-label="Bookmark"><BookmarkIcon /></Button>\n      <Button variant="ghost" aria-label="Share"><ShareIcon /></Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center">
            <Button aria-label="Send">
              <SendIcon />
            </Button>
            <Button variant="secondary" aria-label="Favorite">
              <HeartIcon />
            </Button>
            <Button variant="outline" aria-label="Bookmark">
              <BookmarkIcon />
            </Button>
            <Button variant="ghost" aria-label="Share">
              <ShareIcon />
            </Button>
          </Inline>
        ),
      },
    ],
  },
  {
    id: "full-width",
    title: "Full Width & Loading",
    description: "Flexible and interactive.",
    colSpan: 2,
    examples: [
      {
        id: "button-full-width",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button fullWidth>Send Message</Button>\n      <Button variant="secondary" loading>Loading...</Button>\n      <Button disabled>Disabled</Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center" className="detail-demo-block">
            <Button fullWidth leadingIcon={<SendIcon />}>
              Send Message
            </Button>
            <Button variant="secondary" loading>
              Loading...
            </Button>
            <Button disabled>Disabled</Button>
          </Inline>
        ),
      },
    ],
  },
  {
    id: "groups",
    title: "Button Groups",
    description: "Group related actions.",
    colSpan: 1,
    examples: [
      {
        id: "button-groups",
        code: `import { Tabs, TabsList, TabsTrigger } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <Tabs defaultValue="week" variant="pills" size="sm">\n      <TabsList>\n        <TabsTrigger value="day">Day</TabsTrigger>\n        <TabsTrigger value="week">Week</TabsTrigger>\n        <TabsTrigger value="month">Month</TabsTrigger>\n      </TabsList>\n    </Tabs>\n  );\n}`,
        render: (
          <Tabs defaultValue="week" variant="pills" size="sm">
            <TabsList>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </Tabs>
        ),
      },
    ],
  },
  {
    id: "examples",
    title: "Real-World Examples",
    description: "Buttons in action.",
    colSpan: 3,
    examples: [
      {
        id: "button-real-world",
        code: importCode(
          "Button",
          `export default function Example() {\n  return (\n    <>\n      <Button variant="primary">Get Started →</Button>\n      <Button variant="secondary">Learn More</Button>\n      <Button variant="outline">Save</Button>\n      <Button variant="destructive">Delete</Button>\n    </>\n  );\n}`,
        ),
        render: (
          <Inline gap="sm" align="center">
            <Button variant="primary">Get Started →</Button>
            <Button variant="secondary">Learn More</Button>
            <Button variant="outline" leadingIcon={<HeartIcon />}>
              Save
            </Button>
            <Button variant="destructive" leadingIcon={<TrashIcon />}>
              Delete
            </Button>
          </Inline>
        ),
      },
    ],
  },
];
