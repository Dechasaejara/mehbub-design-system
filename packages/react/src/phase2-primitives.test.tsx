import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  Accordion,
  AgencyProvider,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTrigger,
  Radio,
  RadioGroup,
  Switch,
  Tag,
  Tooltip,
} from "./index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("Phase 2 hardened UI primitives", () => {
  it("Tag supports variants, sizes, leading slot, and removable button", () => {
    const onRemove = vi.fn();
    withProvider(
      <Tag tone="blue" variant="solid" size="sm" onRemove={onRemove}>
        Design
      </Tag>,
    );
    const btn = screen.getByRole("button", { name: "Remove" });
    fireEvent.click(btn);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(btn.closest(".agency-tag")?.getAttribute("data-variant")).toBe(
      "solid",
    );
  });

  it("Checkbox supports sizes, description, and indeterminate state", () => {
    withProvider(
      <Checkbox
        label="Select all"
        description="Includes archived items"
        size="lg"
        indeterminate
      />,
    );
    const input = screen.getByRole("checkbox", {
      name: /Select all/,
    }) as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute("data-indeterminate")).toBe("true");
    expect(screen.getByText("Includes archived items")).toBeInTheDocument();
  });

  it("RadioGroup supports card variant, descriptions, and error state", () => {
    withProvider(
      <RadioGroup
        name="tier"
        label="Tier"
        variant="card"
        defaultValue="pro"
        error="Pick a tier"
      >
        <Radio value="free" label="Free" description="Up to 3 projects" />
        <Radio value="pro" label="Pro" description="Unlimited projects" />
      </RadioGroup>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Pick a tier");
    expect(
      screen.getByRole("radio", { name: /Pro/ }).closest(".agency-radio--card"),
    ).toHaveClass("agency-radio--checked");
  });

  it("Switch supports sizes, description, and start label position", () => {
    withProvider(
      <Switch
        label="Auto-save"
        description="Save drafts every 30s"
        size="lg"
        labelPosition="start"
        defaultChecked
      />,
    );
    const sw = screen.getByRole("switch", { name: "Auto-save" });
    expect(sw.getAttribute("data-size")).toBe("lg");
    expect(sw.getAttribute("data-state")).toBe("checked");
    expect(screen.getByText("Save drafts every 30s")).toBeInTheDocument();
  });

  it("Dialog supports sizes, footer slot, asChild trigger, and localized close", () => {
    withProvider(
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button variant="outline">Open</Button>
        </DialogTrigger>
        <DialogContent
          size="lg"
          title="Settings"
          description="Manage workspace"
          footer={<Button>Save</Button>}
        >
          Body
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole("button", { name: "Close dialog" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
    expect(
      document.querySelector(".agency-dialog--lg")?.getAttribute("data-size"),
    ).toBe("lg");
  });

  it("Tooltip supports all 4 sides and light tone", () => {
    withProvider(
      <Tooltip content="More info" side="right" tone="light">
        <Button>Help</Button>
      </Tooltip>,
    );
    const tip = screen.getByRole("tooltip");
    expect(tip.parentElement?.getAttribute("data-side")).toBe("right");
    expect(tip.parentElement?.getAttribute("data-tone")).toBe("light");
  });

  it("Accordion supports bordered/flush variants, disabled items, and controlled state", () => {
    const onValueChange = vi.fn();
    withProvider(
      <Accordion
        variant="bordered"
        value={["a"]}
        onValueChange={onValueChange}
        items={[
          { id: "a", title: "General", children: "General body" },
          { id: "b", title: "Locked", disabled: true, children: "Hidden" },
        ]}
      />,
    );
    expect(screen.getByText("General body")).toBeInTheDocument();
    const locked = screen.getByRole("button", { name: "Locked" });
    expect(locked).toBeDisabled();
    fireEvent.click(locked);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("has no axe violations across hardened controls", async () => {
    const { container } = withProvider(
      <div>
        <Tag tone="green" variant="outline" onRemove={() => {}}>
          Active
        </Tag>
        <Checkbox label="Agree" description="Terms of service" />
        <RadioGroup name="r" label="Choice" variant="card" defaultValue="1">
          <Radio value="1" label="One" description="First option" />
        </RadioGroup>
        <Switch label="Alerts" description="Email updates" />
        <Accordion
          variant="flush"
          items={[{ id: "1", title: "FAQ", children: "Answer" }]}
        />
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
