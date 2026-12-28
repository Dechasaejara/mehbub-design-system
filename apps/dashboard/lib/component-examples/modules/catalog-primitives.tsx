"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import {
  AspectRatio,
  AvatarGroup,
  BackToTop,
  Banner,
  Button,
  ButtonGroup,
  CircularProgress,
  CodeBlock,
  Collapsible,
  ColorField,
  CopyButton,
  DescriptionList,
  HoverCard,
  Kbd,
  Meter,
  OtpInput,
  Popover,
  Rating,
  ScrollArea,
  SegmentedControl,
  Stat,
  Stepper,
  TagInput,
  Timeline,
  Toggle,
  ToggleGroup,
} from "@dechasaejara/react";

function section(
  name: string,
  render: ComponentExampleSection["examples"][number]["render"],
): ComponentExampleSection[] {
  return [
    {
      id: "default",
      title: "Default",
      examples: [
        {
          id: `${name}-default`,
          code: importCode(
            name,
            `export default function Example() {\n  return <${name} />;\n}`,
          ),
          render,
        },
      ],
    },
  ];
}

export const buttonGroupSections = section(
  "ButtonGroup",
  <ButtonGroup label="Document actions">
    <Button variant="secondary">Save</Button>
    <Button variant="secondary">Share</Button>
    <Button variant="secondary">Archive</Button>
  </ButtonGroup>,
);
export const toggleSections = section(
  "Toggle",
  <Toggle defaultPressed>Bold</Toggle>,
);
export const toggleGroupSections = section(
  "ToggleGroup",
  <ToggleGroup
    label="Alignment"
    defaultValue="left"
    options={[
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" },
    ]}
  />,
);
export const copyButtonSections = section(
  "CopyButton",
  <CopyButton value="INV-2048" />,
);
export const segmentedControlSections = section(
  "SegmentedControl",
  <SegmentedControl
    label="Range"
    defaultValue="week"
    options={[
      { value: "day", label: "Day" },
      { value: "week", label: "Week" },
      { value: "month", label: "Month" },
    ]}
  />,
);
export const ratingSections = section(
  "Rating",
  <Rating label="Quality" defaultValue={4} />,
);
export const otpInputSections = section(
  "OtpInput",
  <OtpInput label="Verification code" />,
);
export const tagInputSections = section(
  "TagInput",
  <TagInput label="Labels" defaultValue={["Design", "Docs"]} />,
);
export const colorFieldSections = section(
  "ColorField",
  <ColorField label="Brand color" defaultValue="#6d35e0" />,
);
export const stepperSections = section(
  "Stepper",
  <Stepper
    label="Checkout"
    current={1}
    steps={[
      { id: "cart", label: "Cart" },
      { id: "pay", label: "Payment", description: "Card or invoice" },
      { id: "done", label: "Done" },
    ]}
  />,
);
export const backToTopSections = section(
  "BackToTop",
  <>
    <p>The control appears after the page scrolls past the threshold.</p>
    <BackToTop threshold={0} />
  </>,
);
export const popoverSections = section(
  "Popover",
  <Popover trigger={<Button variant="outline">Details</Button>} title="Order">
    <p>Paid 2 minutes ago.</p>
  </Popover>,
);
export const hoverCardSections = section(
  "HoverCard",
  <HoverCard trigger={<Button variant="ghost">Ana</Button>}>
    Designer on the website team.
  </HoverCard>,
);
export const bannerSections = section(
  "Banner",
  <Banner title="Workspace synced" action={<Button size="sm">View</Button>}>
    All pages are up to date.
  </Banner>,
);
export const meterSections = section(
  "Meter",
  <Meter label="Storage" value={64} />,
);
export const circularProgressSections = section(
  "CircularProgress",
  <CircularProgress label="Upload" value={72} />,
);
export const kbdSections = section(
  "Kbd",
  <span>
    Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
  </span>,
);
export const codeBlockSections = section(
  "CodeBlock",
  <CodeBlock code={'import { Button } from "@dechasaejara/react";'} />,
);
export const descriptionListSections = section(
  "DescriptionList",
  <DescriptionList
    items={[
      { term: "Owner", detail: "Ana" },
      { term: "Status", detail: "Live" },
    ]}
  />,
);
export const timelineSections = section(
  "Timeline",
  <Timeline
    label="Activity"
    items={[
      { id: "1", title: "Order #218 paid", meta: "2 min ago" },
      { id: "2", title: "Ana edited a file", meta: "1 h ago" },
    ]}
  />,
);
export const avatarGroupSections = section(
  "AvatarGroup",
  <AvatarGroup
    label="Reviewers"
    people={[
      { name: "Ana Bekele" },
      { name: "Ben Cole" },
      { name: "Cleo Diaz" },
      { name: "Dev Shah" },
      { name: "Eli Park" },
    ]}
  />,
);
export const statSections = section(
  "Stat",
  <Stat label="Revenue" value="$48.2k" delta="+12%" tone="up" />,
);
export const collapsibleSections = section(
  "Collapsible",
  <Collapsible title="Shipping notes" defaultOpen>
    Leave the package with reception.
  </Collapsible>,
);
export const aspectRatioSections = section(
  "AspectRatio",
  <AspectRatio ratio={16 / 9}>
    <div>16:9 preview</div>
  </AspectRatio>,
);
export const scrollAreaSections = section(
  "ScrollArea",
  <ScrollArea label="Recent files" maxHeight={96}>
    <p>Brief</p>
    <p>Draft</p>
    <p>Logo</p>
    <p>Invoice</p>
    <p>Notes</p>
  </ScrollArea>,
);
