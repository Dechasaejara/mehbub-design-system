"use client";

import {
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
  Input,
  ProgressIndicator,
  Radio,
  RadioGroup,
  Switch,
  Tooltip,
} from "@dechasaejara/react";

export function ComponentPreview({ name }: { name: string }) {
  switch (name) {
    case "Button":
      return (
        <div className="catalog-sample">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      );
    case "Input":
      return (
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          hint="Supports text, number, password, search, and date types."
        />
      );
    case "Checkbox":
      return (
        <Checkbox label="Send me product updates" defaultChecked />
      );
    case "RadioGroup":
      return (
        <RadioGroup name="preview-plan" defaultValue="pro" label="Plan">
          <Radio value="starter" label="Starter" />
          <Radio value="pro" label="Pro" />
        </RadioGroup>
      );
    case "Switch":
      return <Switch label="Enable notifications" defaultChecked />;
    case "Card":
      return (
        <Card>
          <CardHeader>
            <CardTitle>Workspace summary</CardTitle>
          </CardHeader>
          <p>Grouped content, media, and actions in one scannable surface.</p>
          <CardFooter>
            <Button size="sm">Open</Button>
          </CardFooter>
        </Card>
      );
    case "DropdownMenu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger>Choose action</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    case "Dialog":
      return (
        <Dialog>
          <DialogTrigger>Open dialog</DialogTrigger>
          <DialogContent
            title="Confirm publish"
            description="Modal for critical tasks, confirmations, and alerts."
          >
            <Button size="sm">Publish now</Button>
          </DialogContent>
        </Dialog>
      );
    case "ProgressIndicator":
      return (
        <ProgressIndicator value={68} label="Release checklist progress" />
      );
    case "Tooltip":
      return (
        <Tooltip content="Helper text on hover or keyboard focus">
          <Button variant="tertiary" type="button">
            Hover me
          </Button>
        </Tooltip>
      );
    default:
      return (
        <p className="catalog-help">
          Preview coming soon. Import from <code>@dechasaejara/react</code>.
        </p>
      );
  }
}