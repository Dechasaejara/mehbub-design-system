import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BarChart, DonutChart, Sparkline } from "./charts.js";

describe("Charts", () => {
  it("renders BarChart vertical and horizontal orientations", () => {
    const data = [
      { label: "Forms", value: 12 },
      { label: "Layout", value: 8 },
    ];
    const { rerender } = render(
      <BarChart data={data} ariaLabel="Category breakdown" />,
    );
    expect(
      screen.getByRole("img", { name: "Category breakdown" }),
    ).toBeTruthy();
    expect(screen.getByText("Forms")).toBeTruthy();
    expect(screen.getByText("12")).toBeTruthy();

    rerender(
      <BarChart
        data={data}
        orientation="horizontal"
        ariaLabel="Horizontal breakdown"
      />,
    );
    expect(
      screen.getByRole("img", { name: "Horizontal breakdown" }),
    ).toBeTruthy();
  });

  it("renders DonutChart with total and legend", () => {
    render(
      <DonutChart
        data={[
          { label: "Stable", value: 28, tone: "success" },
          { label: "Beta", value: 11, tone: "primary" },
        ]}
        centerLabel="Components"
        ariaLabel="Maturity donut"
      />,
    );
    expect(screen.getByRole("img", { name: "Maturity donut" })).toBeTruthy();
    expect(screen.getByText("39")).toBeTruthy();
    expect(screen.getByText("Components")).toBeTruthy();
    expect(screen.getByText("Stable")).toBeTruthy();
  });

  it("renders Sparkline with labels", () => {
    render(
      <Sparkline
        values={[10, 18, 26, 39]}
        labels={["v0.4", "v0.5", "v0.6", "v0.7"]}
        ariaLabel="Growth trend"
      />,
    );
    expect(screen.getByRole("img", { name: "Growth trend" })).toBeTruthy();
    expect(screen.getByText("v0.7")).toBeTruthy();
  });
});
