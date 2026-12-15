import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Badge } from "./index.js";

describe("Badge", () => {
  it("renders default subtle neutral md count with tone/variant/size data attributes", () => {
    const { container } = render(<Badge value={4} />);
    const badge = container.querySelector(".agency-badge") as HTMLElement;
    expect(badge.textContent).toBe("4");
    expect(badge.className).toContain("agency-badge--neutral");
    expect(badge.className).toContain("agency-badge--subtle");
    expect(badge.className).toContain("agency-badge--md");
    expect(badge.getAttribute("data-tone")).toBe("neutral");
    expect(badge.getAttribute("data-variant")).toBe("subtle");
    expect(badge.getAttribute("data-size")).toBe("md");
  });

  it("caps numeric values at max", () => {
    const { container } = render(<Badge value={120} max={99} tone="danger" />);
    expect(container.querySelector(".agency-badge")?.textContent).toBe("99+");
  });

  it("supports solid and outline variants and sm size", () => {
    const { container, rerender } = render(
      <Badge value={2} tone="success" variant="solid" size="sm" />,
    );
    let badge = container.querySelector(".agency-badge") as HTMLElement;
    expect(badge.className).toContain("agency-badge--solid");
    expect(badge.className).toContain("agency-badge--sm");
    expect(badge.className).toContain("agency-badge--success");

    rerender(<Badge value={2} tone="info" variant="outline" />);
    badge = container.querySelector(".agency-badge") as HTMLElement;
    expect(badge.className).toContain("agency-badge--outline");
    expect(badge.getAttribute("data-variant")).toBe("outline");
  });

  it("exposes a label to assistive tech for count badges without hiding the count", () => {
    const { container } = render(<Badge value={3} label="unread messages" />);
    expect(container.querySelector(".agency-badge")?.textContent).toBe(
      "3unread messages",
    );
    expect(screen.getByText("unread messages")).toBeInTheDocument();
  });

  it("renders dots as a named image and ignores variant and size", () => {
    const { container } = render(
      <Badge
        dot
        label="3 unread notifications"
        tone="info"
        variant="solid"
        size="sm"
      />,
    );
    const dot = screen.getByRole("img", { name: "3 unread notifications" });
    expect(dot.className).toContain("agency-badge--dot");
    expect(dot.className).not.toContain("agency-badge--solid");
    expect(dot.className).not.toContain("agency-badge--sm");
    expect(container.querySelector(".agency-badge-dot")).not.toBeNull();
  });

  it("supports asChild with the caller-provided element and forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} asChild value={3} tone="info">
        <a href="/inbox">Inbox</a>
      </Badge>,
    );
    const link = screen.getByRole("link", { name: "Inbox" });
    expect(link.tagName).toBe("A");
    expect(link.className).toContain("agency-badge");
    expect(link.className).toContain("agency-badge--info");
    expect(ref.current).toBe(link);
  });

  it("has no axe accessibility violations", async () => {
    const { container } = render(
      <div>
        <Badge value={5} label="unread" />
        <Badge dot label="New activity" tone="success" />
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
