import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AgencyProvider } from "./provider.js";
import {
  Banner,
  ButtonGroup,
  Collapsible,
  Meter,
  OtpInput,
  Rating,
  Stat,
  Stepper,
  Toggle,
} from "./index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("catalog primitives", () => {
  it("toggles pressed state and groups buttons", async () => {
    const user = userEvent.setup();
    withProvider(
      <>
        <ButtonGroup label="Format">
          <Toggle>Bold</Toggle>
        </ButtonGroup>
        <Rating label="Score" defaultValue={2} />
      </>,
    );
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold.getAttribute("aria-pressed")).toBe("false");
    await user.click(bold);
    expect(bold.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("radio", { name: "2 of 5" })).toBeTruthy();
  });

  it("exposes meter, banner, stepper, stat, otp, and collapsible semantics", async () => {
    const user = userEvent.setup();
    withProvider(
      <>
        <Meter label="Storage" value={40} />
        <Banner title="Synced">Ready</Banner>
        <Stat label="Orders" value="12" delta="+2" tone="up" />
        <Stepper
          label="Flow"
          current={0}
          steps={[{ id: "a", label: "Start" }]}
        />
        <OtpInput label="Code" length={4} />
        <Collapsible title="Notes">Hidden until opened</Collapsible>
      </>,
    );
    expect(screen.getByRole("meter", { name: "Storage" })).toBeTruthy();
    expect(screen.getByRole("status")).toHaveTextContent("Synced");
    expect(screen.getByText("Orders")).toBeTruthy();
    expect(screen.getByRole("list", { name: "Flow" })).toBeTruthy();
    expect(screen.getByLabelText("Code digit 1")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Notes" }));
    expect(screen.getByText("Hidden until opened")).toBeTruthy();
  });
});
