import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AgencyProvider } from "./provider.js";
import {
  Alert,
  Button,
  Drawer,
  EmptyState,
  Input,
  Pagination,
  Separator,
  Skeleton,
  Slider,
} from "./index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("quality primitives", () => {
  it("marks optional fields and keeps labels accessible", () => {
    withProvider(<Input label="Nickname" optional />);
    expect(screen.getByLabelText(/Nickname/)).toBeTruthy();
    expect(screen.getByText("(optional)")).toBeTruthy();
  });

  it("exposes danger as a button variant", () => {
    withProvider(<Button variant="danger">Delete file</Button>);
    expect(
      screen
        .getByRole("button", { name: "Delete file" })
        .getAttribute("data-variant"),
    ).toBe("danger");
  });

  it("renders alert, empty state, skeleton, separator, and slider", () => {
    withProvider(
      <>
        <Alert tone="danger" title="Could not save">
          Retry the request.
        </Alert>
        <EmptyState title="No records yet" action={<Button>Create</Button>} />
        <Skeleton />
        <Separator />
        <Slider label="Volume" defaultValue={20} />
      </>,
    );
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("No records yet")).toBeTruthy();
    expect(screen.getByLabelText("Volume")).toBeTruthy();
  });

  it("paginates and marks the current page", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    withProvider(
      <Pagination page={1} pageCount={3} onPageChange={onPageChange} />,
    );
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("opens a drawer dialog", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open drawer</Button>
          <Drawer open={open} onOpenChange={setOpen} title="Filters">
            <Button onClick={() => setOpen(false)}>Close</Button>
          </Drawer>
        </>
      );
    }
    withProvider(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    expect(screen.getByRole("dialog", { name: "Filters" })).toBeTruthy();
  });
});
