import React, { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  AgencyProvider,
  AdminEmptyState,
  AdminStatusBadge,
  Button,
  ConfirmDialog,
  KpiWidget,
  ThemeSwitcher,
  statusTone,
} from "../index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("admin-ui MDS components", () => {
  it("maps EGMS organization lifecycle statuses", () => {
    expect(statusTone("APPLICATION")).toBe("info");
    expect(statusTone("PENDING_VERIFICATION")).toBe("info");
    expect(statusTone("ACTIVE")).toBe("ok");
    expect(statusTone("SUSPENDED")).toBe("warn");
    expect(statusTone("CLOSED")).toBe("muted");

    withProvider(<AdminStatusBadge status="SUSPENDED" />);
    expect(screen.getByText("Suspended")).toBeTruthy();
  });

  it("renders AdminEmptyState action slot", () => {
    withProvider(
      <AdminEmptyState
        title="No organizations yet"
        body="Create the first registration to get started."
        action={<Button>New organization</Button>}
      />,
    );
    expect(screen.getByText("No organizations yet")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "New organization" }),
    ).toBeTruthy();
  });

  it("renders KpiWidget value, change, and interactive selection", () => {
    const onClick = vi.fn();
    withProvider(
      <KpiWidget
        label="Active"
        value="128"
        change="+4%"
        trend="up"
        tone="success"
        interactive
        selected
        onClick={onClick}
      />,
    );
    expect(screen.getByText("128")).toBeTruthy();
    expect(screen.getByText("+4%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Active" }));
    expect(onClick).toHaveBeenCalled();
  });

  it("ThemeSwitcher toggles mode and brand", () => {
    function Demo() {
      const [mode, setMode] = useState<"light" | "dark">("light");
      const [brandId, setBrandId] = useState("egms");
      return (
        <ThemeSwitcher
          mode={mode}
          onModeChange={setMode}
          brandId={brandId}
          onBrandChange={setBrandId}
          brands={[
            { id: "egms", label: "EGMS" },
            { id: "mehbub", label: "Mehbub" },
          ]}
        />
      );
    }
    withProvider(<Demo />);
    fireEvent.click(
      screen.getByRole("button", { name: /Switch to dark mode/i }),
    );
    expect(
      screen.getByRole("button", { name: /Switch to light mode/i }),
    ).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Brand"), {
      target: { value: "mehbub" },
    });
    expect((screen.getByLabelText("Brand") as HTMLSelectElement).value).toBe(
      "mehbub",
    );
  });

  it("ConfirmDialog supports destructive confirm + loading", () => {
    const onConfirm = vi.fn();
    withProvider(
      <ConfirmDialog
        open
        onOpenChange={() => undefined}
        title="Suspend organization?"
        description="Members will lose access immediately."
        variant="destructive"
        confirmLabel="Suspend"
        loading
        onConfirm={onConfirm}
      />,
    );
    expect(screen.getByText("Suspend organization?")).toBeTruthy();
    const confirm = screen.getByRole("button", { name: /Suspend/i });
    expect(confirm).toBeDisabled();
  });
});
