import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import React from "react";
import { AgencyProvider } from "./provider";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Inline,
  InlineMessage,
  Input,
  Stack,
} from "./components/index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("Button accessibility and states", () => {
  it("renders a native button with a safe default type and variant class", () => {
    withProvider(<Button variant="secondary">Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("agency-button--secondary");
    expect(button.className).toContain("agency-button--md");
  });

  it("keeps disabled and loading states unavailable and announces busy status", () => {
    withProvider(<Button disabled>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();

    const { container } = withProvider(<Button loading>Submit order</Button>);
    const loadingButton = container.querySelector("button")!;
    expect(loadingButton).toHaveAttribute("aria-busy", "true");
    expect(loadingButton).toBeDisabled();
    expect(loadingButton).toHaveTextContent("Submit order");
    expect(
      screen.getByText("Loading…", { selector: ".agency-visually-hidden" }),
    ).toBeInTheDocument();
  });

  it("allows an explicit submit type and preserves its accessible name", async () => {
    withProvider(
      <Button type="submit" aria-label="Save profile">
        Save
      </Button>,
    );
    expect(
      screen.getByRole("button", { name: "Save profile" }),
    ).toHaveAttribute("type", "submit");
  });

  it("has no axe violations inside AgencyProvider", async () => {
    const { container } = withProvider(<Button>Continue</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders glass material variant classes", () => {
    withProvider(<Button variant="glass">Glass</Button>);
    const button = screen.getByRole("button", { name: "Glass" });
    expect(button.className).toContain("agency-button--glass");
    expect(button.className).toContain("agency-button--material");
  });

  it("supports icon-only buttons with an accessible name", () => {
    withProvider(
      <Button variant="glass" iconOnly aria-label="Add item">
        +
      </Button>,
    );
    expect(
      screen.getByRole("button", { name: "Add item" }),
    ).toBeInTheDocument();
  });

  it("announces custom loading text to screen readers", () => {
    withProvider(
      <Button loading loadingText="Publishing draft">
        Publish
      </Button>,
    );
    expect(
      screen.getByText("Publishing draft", {
        selector: ".agency-visually-hidden",
      }),
    ).toBeInTheDocument();
  });
});

describe("Input accessibility", () => {
  it("associates its visible label and hint with the input", () => {
    withProvider(
      <Input id="email" label="Email address" hint="Use your work email" />,
    );
    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("id", "email");
    expect(input).toHaveAttribute("aria-describedby", "email-hint");
    expect(document.getElementById("email-hint")).toHaveTextContent(
      "Use your work email",
    );
  });

  it("announces errors, marks invalid input, and retains caller descriptions", () => {
    withProvider(
      <Input
        id="email"
        aria-describedby="privacy-note"
        label="Email address"
        hint="Will not be shared"
        error="Enter a valid email"
      />,
    );
    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "privacy-note email-error",
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
    expect(document.getElementById("email-hint")).toBeNull();
  });

  it("supports caller-provided accessible names when a visible label is not appropriate", () => {
    withProvider(<Input aria-label="Search components" placeholder="Search" />);
    expect(
      screen.getByRole("textbox", { name: "Search components" }),
    ).toHaveAttribute("placeholder", "Search");
  });

  it("has no axe violations inside AgencyProvider", async () => {
    const { container } = withProvider(<Input label="Name" id="name" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

describe("Card", () => {
  it("renders its content in the card section", () => {
    withProvider(<Card aria-label="Account summary">Balance</Card>);
    expect(screen.getByLabelText("Account summary")).toHaveTextContent(
      "Balance",
    );
    expect(screen.getByLabelText("Account summary").tagName).toBe("SECTION");
  });
});

describe("content, feedback, and layout components", () => {
  it("gives avatars an accessible name", () => {
    withProvider(<Avatar name="Amina Yusuf" />);
    expect(screen.getByRole("img", { name: "Amina Yusuf" })).toHaveTextContent(
      "AY",
    );
  });

  it("supports decorative avatars without an accessible name", () => {
    const { container } = withProvider(
      <Avatar name="Amina Yusuf" decorative />,
    );
    expect(container.querySelector(".agency-avatar")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container.querySelector('[aria-label="Amina Yusuf"]')).toBeNull();
  });

  it("renders a count badge and a named status dot", () => {
    const { container: countContainer } = withProvider(
      <Badge value={120} max={99} tone="danger" />,
    );
    expect(countContainer).toHaveTextContent("99+");

    withProvider(<Badge dot label="3 unread notifications" tone="info" />);
    expect(screen.getByLabelText("3 unread notifications")).toBeInTheDocument();
    expect(document.querySelector(".agency-badge-dot")).toBeInTheDocument();
  });

  it("uses status semantics for messages and alert semantics for errors", () => {
    withProvider(
      <InlineMessage title="Saved">Changes are ready.</InlineMessage>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Changes are ready.");

    withProvider(
      <InlineMessage tone="error">Publishing failed.</InlineMessage>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Publishing failed.");
  });

  it("renders token-spaced layout primitives", () => {
    const { container: vertical } = withProvider(
      <Stack gap={4}>
        <span>A</span>
        <span>B</span>
      </Stack>,
    );
    const stack = vertical.querySelector(".agency-stack");
    expect(stack).toBeTruthy();
    expect(
      (stack as HTMLElement).style.getPropertyValue("--agency-layout-gap"),
    ).toContain("--agency-space-4");

    const { container: horizontal } = withProvider(
      <Inline wrap={false}>
        <span>A</span>
        <span>B</span>
      </Inline>,
    );
    const inline = horizontal.querySelector(".agency-inline");
    expect(inline?.className).not.toContain("agency-inline--wrap");
  });
});
