"use client";

import type { ReactNode } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Inline,
  InlineMessage,
  Input,
  ProgressIndicator,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Tag,
  Tooltip,
} from "@dechasaejara/react";
import { ComponentPreview } from "../app/_components/ComponentPreview";

export type ComponentExample = {
  id: string;
  title?: string;
  description?: string;
  code: string;
  render: ReactNode;
};

export type ComponentExampleSection = {
  id: string;
  title: string;
  description?: string;
  examples: ComponentExample[];
};

function importCode(name: string, body: string) {
  return `import { ${name} } from "@dechasaejara/react";\n\n${body}`;
}

const EXAMPLES: Record<string, ComponentExampleSection[]> = {
  Button: [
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
  ],
  Input: [
    {
      id: "default",
      title: "Default",
      description:
        "Provide a visible label whenever possible. Use hint for guidance and error for validation failures.",
      examples: [
        {
          id: "input-default",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input\n      id="email"\n      label="Work email"\n      type="email"\n      placeholder="you@company.com"\n      hint="Use the address connected to your account."\n    />\n  );\n}`,
          ),
          render: (
            <Input
              id="email-default"
              label="Work email"
              type="email"
              placeholder="you@company.com"
              hint="Use the address connected to your account."
            />
          ),
        },
      ],
    },
    {
      id: "states",
      title: "States",
      examples: [
        {
          id: "input-error",
          title: "Error",
          description: "Error marks the field invalid and announces the message.",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input\n      id="email"\n      label="Work email"\n      type="email"\n      error="Enter a valid email address."\n    />\n  );\n}`,
          ),
          render: (
            <Input
              id="email-error"
              label="Work email"
              type="email"
              error="Enter a valid email address."
            />
          ),
        },
        {
          id: "input-disabled",
          title: "Disabled",
          code: importCode(
            "Input",
            `export default function Example() {\n  return (\n    <Input id="team" label="Team" value="Design systems" disabled />\n  );\n}`,
          ),
          render: (
            <Input id="team-disabled" label="Team" value="Design systems" disabled />
          ),
        },
      ],
    },
  ],
  Checkbox: [
    {
      id: "default",
      title: "Default",
      description: "Use checkboxes when people can select multiple independent options.",
      examples: [
        {
          id: "checkbox-default",
          code: importCode(
            "Checkbox",
            `export default function Example() {\n  return <Checkbox label="Send me product updates" defaultChecked />;\n}`,
          ),
          render: <Checkbox label="Send me product updates" defaultChecked />,
        },
      ],
    },
    {
      id: "states",
      title: "States",
      examples: [
        {
          id: "checkbox-disabled",
          title: "Disabled",
          code: importCode(
            "Checkbox",
            `export default function Example() {\n  return <Checkbox label="Include beta features" disabled />;\n}`,
          ),
          render: <Checkbox label="Include beta features" disabled />,
        },
      ],
    },
  ],
  Switch: [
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
  ],
  Card: [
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
  ],
  Dialog: [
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
  ],
  RadioGroup: [
    {
      id: "default",
      title: "Default",
      description: "Use a radio group when only one option can be selected.",
      examples: [
        {
          id: "radio-default",
          code: importCode(
            "RadioGroup, Radio",
            `export default function Example() {\n  return (\n    <RadioGroup name="plan" defaultValue="pro" label="Plan">\n      <Radio value="starter" label="Starter" />\n      <Radio value="pro" label="Pro" />\n    </RadioGroup>\n  );\n}`,
          ),
          render: (
            <RadioGroup name="docs-plan" defaultValue="pro" label="Plan">
              <Radio value="starter" label="Starter" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        },
      ],
    },
  ],
  DropdownMenu: [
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
  ],
  ProgressIndicator: [
    {
      id: "default",
      title: "Default",
      description: "Show completion status or loading activity for a process.",
      examples: [
        {
          id: "progress-default",
          code: importCode(
            "ProgressIndicator",
            `export default function Example() {\n  return (\n    <ProgressIndicator value={68} label="Release checklist progress" />\n  );\n}`,
          ),
          render: (
            <ProgressIndicator value={68} label="Release checklist progress" />
          ),
        },
      ],
    },
  ],
  Tooltip: [
    {
      id: "default",
      title: "Default",
      description: "Show brief helper text on hover or keyboard focus.",
      examples: [
        {
          id: "tooltip-default",
          code: importCode(
            "Tooltip, Button",
            `export default function Example() {\n  return (\n    <Tooltip content="Helper text on hover or keyboard focus">\n      <Button variant="tertiary">Hover me</Button>\n    </Tooltip>\n  );\n}`,
          ),
          render: (
            <Tooltip content="Helper text on hover or keyboard focus">
              <Button variant="tertiary">Hover me</Button>
            </Tooltip>
          ),
        },
      ],
    },
  ],
  Avatar: [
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
  ],
  Badge: [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "badge-default",
          code: importCode(
            "Badge, Inline",
            `export default function Example() {\n  return (\n    <Inline gap={2}>\n      <Badge value={12} tone="info" />\n      <Badge dot label="New updates" tone="success" />\n    </Inline>\n  );\n}`,
          ),
          render: (
            <Inline gap={2}>
              <Badge value={12} tone="info" />
              <Badge dot label="New updates" tone="success" />
            </Inline>
          ),
        },
      ],
    },
  ],
  Tag: [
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
  ],
  InlineMessage: [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "inline-message-default",
          code: importCode(
            "InlineMessage",
            `export default function Example() {\n  return (\n    <InlineMessage tone="success">Changes are ready to publish.</InlineMessage>\n  );\n}`,
          ),
          render: (
            <InlineMessage tone="success">
              Changes are ready to publish.
            </InlineMessage>
          ),
        },
      ],
    },
  ],
  Stack: [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "stack-default",
          code: importCode(
            "Stack, Button",
            `export default function Example() {\n  return (\n    <Stack gap={3}>\n      <Button>Primary</Button>\n      <Button variant="secondary">Secondary</Button>\n    </Stack>\n  );\n}`,
          ),
          render: (
            <Stack gap={3}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
            </Stack>
          ),
        },
      ],
    },
  ],
  Inline: [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: "inline-default",
          code: importCode(
            "Inline, Tag, Badge",
            `export default function Example() {\n  return (\n    <Inline gap={2}>\n      <Tag tone="green">Active</Tag>\n      <Badge value={3} tone="info" />\n    </Inline>\n  );\n}`,
          ),
          render: (
            <Inline gap={2}>
              <Tag tone="green">Active</Tag>
              <Badge value={3} tone="info" />
            </Inline>
          ),
        },
      ],
    },
  ],
};

export function getComponentExamples(name: string): ComponentExampleSection[] {
  if (EXAMPLES[name]) return EXAMPLES[name];

  return [
    {
      id: "default",
      title: "Default",
      description: `Live preview of ${name} from @dechasaejara/react.`,
      examples: [
        {
          id: `${name.toLowerCase()}-default`,
          code: `import { ${name} } from "@dechasaejara/react";\n\nexport default function Example() {\n  return <${name} />;\n}`,
          render: <ComponentPreview name={name} />,
        },
      ],
    },
  ];
}
