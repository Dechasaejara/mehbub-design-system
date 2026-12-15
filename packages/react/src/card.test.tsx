import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./index.js";

describe("Card", () => {
  it("keeps the default variant and md padding with no extra modifiers", () => {
    render(<Card aria-label="Default card">Body</Card>);
    const card = screen.getByLabelText("Default card");
    expect(card.tagName).toBe("SECTION");
    expect(card.className).toContain("agency-card");
    expect(card.className).toContain("agency-card--default");
    expect(card.className).toContain("agency-card--pad-md");
    expect(card.className).not.toContain("agency-card--interactive");
    expect(card.getAttribute("data-variant")).toBe("default");
    expect(card.getAttribute("data-padding")).toBe("md");
    expect(card.hasAttribute("data-interactive")).toBe(false);
  });

  it("supports outlined, elevated, and filled variants", () => {
    const { rerender } = render(
      <Card aria-label="Card" variant="outlined">
        A
      </Card>,
    );
    expect(screen.getByLabelText("Card").className).toContain(
      "agency-card--outlined",
    );

    rerender(
      <Card aria-label="Card" variant="elevated">
        A
      </Card>,
    );
    expect(screen.getByLabelText("Card").className).toContain(
      "agency-card--elevated",
    );

    rerender(
      <Card aria-label="Card" variant="filled">
        A
      </Card>,
    );
    const card = screen.getByLabelText("Card");
    expect(card.className).toContain("agency-card--filled");
    expect(card.getAttribute("data-variant")).toBe("filled");
  });

  it("supports none/sm/lg padding", () => {
    const { rerender } = render(
      <Card aria-label="Card" padding="none">
        A
      </Card>,
    );
    expect(screen.getByLabelText("Card").className).toContain(
      "agency-card--pad-none",
    );

    rerender(
      <Card aria-label="Card" padding="sm">
        A
      </Card>,
    );
    expect(screen.getByLabelText("Card").className).toContain(
      "agency-card--pad-sm",
    );

    rerender(
      <Card aria-label="Card" padding="lg">
        A
      </Card>,
    );
    const card = screen.getByLabelText("Card");
    expect(card.className).toContain("agency-card--pad-lg");
    expect(card.getAttribute("data-padding")).toBe("lg");
  });

  it("marks interactive cards and merges custom className", () => {
    render(
      <Card aria-label="Link card" interactive className="custom-card">
        A
      </Card>,
    );
    const card = screen.getByLabelText("Link card");
    expect(card.className).toContain("agency-card--interactive");
    expect(card.className).toContain("custom-card");
    expect(card.getAttribute("data-interactive")).toBe("true");
  });

  it("supports asChild and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Card ref={ref} asChild interactive>
        <article data-testid="article-card">Body</article>
      </Card>,
    );
    const article = screen.getByTestId("article-card");
    expect(article.tagName).toBe("ARTICLE");
    expect(article.className).toContain("agency-card");
    expect(ref.current).toBe(article);
  });

  it("composes header, title levels, description, and footer alignment", () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle as="h2">Plan</CardTitle>
          <CardDescription>Monthly billing</CardDescription>
        </CardHeader>
        <CardFooter align="between">
          <button type="button">Cancel</button>
        </CardFooter>
      </Card>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Plan" }),
    ).toBeTruthy();
    expect(
      container.querySelector(".agency-card-footer--between"),
    ).not.toBeNull();
    expect(
      container
        .querySelector(".agency-card-footer")
        ?.getAttribute("data-align"),
    ).toBe("between");
  });

  it("defaults CardTitle to h3 and CardFooter to start alignment", () => {
    const { container } = render(
      <Card>
        <CardTitle>Default title</CardTitle>
        <CardFooter>
          <button type="button">Ok</button>
        </CardFooter>
      </Card>,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Default title" }),
    ).toBeTruthy();
    expect(
      container.querySelector(".agency-card-footer--start"),
    ).not.toBeNull();
  });

  it("has no axe accessibility violations", async () => {
    const { container } = render(
      <Card aria-labelledby="card-title" variant="elevated">
        <CardHeader>
          <CardTitle id="card-title" as="h2">
            Usage
          </CardTitle>
          <CardDescription>This month</CardDescription>
        </CardHeader>
        <CardFooter align="end">
          <button type="button">View</button>
        </CardFooter>
      </Card>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
