import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AgencyProvider } from "./provider.js";

function rootOf(container: HTMLElement): HTMLElement {
  const root = container.querySelector(".agency-root");
  if (!(root instanceof HTMLElement)) throw new Error("missing .agency-root");
  return root;
}

describe("AgencyProvider designStyle", () => {
  it("defaults to modern", () => {
    const { container } = render(
      <AgencyProvider>
        <span />
      </AgencyProvider>,
    );
    expect(rootOf(container).getAttribute("data-design-style")).toBe("modern");
  });

  it("sets data-design-style and leaves brand colors in place", () => {
    const { container } = render(
      <AgencyProvider designStyle="flat" mode="dark">
        <span />
      </AgencyProvider>,
    );
    const root = rootOf(container);
    expect(root.getAttribute("data-design-style")).toBe("minimalist");
    expect(root.getAttribute("data-color-mode")).toBe("dark");
    expect(
      root.style.getPropertyValue("--agency-color-action-primary"),
    ).not.toBe("");
  });

  it("applies a new production style such as clay", () => {
    const { container } = render(
      <AgencyProvider designStyle="clay">
        <span />
      </AgencyProvider>,
    );
    expect(rootOf(container).getAttribute("data-design-style")).toBe("clay");
  });

  it("does not set inline geometry for non-modern styles", () => {
    const { container } = render(
      <AgencyProvider designStyle="glassmorphism">
        <span />
      </AgencyProvider>,
    );
    expect(rootOf(container).style.getPropertyValue("--agency-radius-md")).toBe(
      "",
    );
  });
});
