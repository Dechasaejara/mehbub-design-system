import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { AgencyProvider } from "./provider";
import {
  Checkbox,
  Dialog,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  ProgressIndicator,
  Radio,
  RadioGroup,
  Switch,
  Tooltip,
} from "./interactive/index.js";
import { Button } from "./components/index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("interactive primitives", () => {
  it("renders checkbox and switch with accessible names", () => {
    withProvider(<Checkbox label="Accept terms" defaultChecked />);
    expect(
      screen.getByRole("checkbox", { name: "Accept terms" }),
    ).toBeChecked();

    withProvider(<Switch label="Enable alerts" defaultChecked />);
    expect(
      screen.getByRole("switch", { name: "Enable alerts" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("supports radio group single selection", async () => {
    const user = userEvent.setup();
    withProvider(
      <RadioGroup name="plan" defaultValue="pro" label="Billing plan">
        <Radio value="starter" label="Starter" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );
    const pro = screen.getByRole("radio", { name: "Pro" });
    const starter = screen.getByRole("radio", { name: "Starter" });
    expect(pro).toBeChecked();
    await user.click(starter);
    expect(starter).toBeChecked();
    expect(pro).not.toBeChecked();
  });

  it("opens dropdown menu and dialog", async () => {
    const user = userEvent.setup();

    withProvider(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await user.click(screen.getByRole("button", { name: "Actions" }));
    expect(screen.getByRole("menuitem", { name: "Edit" })).toBeInTheDocument();

    withProvider(
      <Dialog defaultOpen>
        <DialogContent title="Confirm">
          <p>Delete this item?</p>
        </DialogContent>
      </Dialog>,
    );
    expect(
      screen.getByRole("heading", { name: "Confirm" }),
    ).toBeInTheDocument();
  });

  it("renders progress and tooltip helpers", () => {
    withProvider(<ProgressIndicator value={40} max={100} label="Uploading" />);
    expect(
      screen.getByRole("progressbar", { name: "Uploading" }),
    ).toHaveAttribute("aria-valuenow", "40");

    withProvider(
      <Tooltip content="Copy link">
        <Button variant="tertiary">Share</Button>
      </Tooltip>,
    );
    expect(screen.getByRole("tooltip")).toHaveTextContent("Copy link");
  });
});
