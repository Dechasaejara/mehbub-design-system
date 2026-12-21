import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  AgencyProvider,
  GridCol,
  LayoutGrid,
  WorkspacePage,
} from "../index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("LayoutGrid / GridCol", () => {
  it("applies responsive span class names", () => {
    const { container } = withProvider(
      <LayoutGrid gap="sm">
        <GridCol span={12} md={6} lg={4} start={1}>
          Cell
        </GridCol>
      </LayoutGrid>,
    );

    const grid = container.querySelector(".agency-layout-grid");
    const col = container.querySelector(".agency-grid-col");
    expect(grid?.className).toContain("agency-layout-grid--gap-sm");
    expect(col?.className).toContain("agency-grid-col--span-12");
    expect(col?.className).toContain("agency-grid-col--md-span-6");
    expect(col?.className).toContain("agency-grid-col--lg-span-4");
    expect(col?.className).toContain("agency-grid-col--start-1");
  });
});

describe("WorkspacePage", () => {
  it("renders title, eyebrow, and breadcrumb", () => {
    withProvider(
      <WorkspacePage
        title="Brands"
        eyebrow="WORKSPACE"
        description="Client themes"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Brands" }]}
      >
        <p>Body content</p>
      </WorkspacePage>,
    );

    expect(screen.getByRole("heading", { name: "Brands" })).toBeTruthy();
    expect(screen.getByText("WORKSPACE")).toBeTruthy();
    expect(screen.getByText("Client themes")).toBeTruthy();
    expect(screen.getByText("Home")).toBeTruthy();
    expect(screen.getByText("Body content")).toBeTruthy();
  });
});
