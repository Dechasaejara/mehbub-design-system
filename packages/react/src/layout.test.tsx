import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { AgencyProvider } from "./provider.js";
import { defaultTheme } from "@dechasaejara/themes";
import { FormErrors } from "./layout/form-errors.js";
import { Accordion } from "./layout/accordion.js";
import { DataGrid } from "./data-grid/DataGrid.js";
import { AdminPageHeader, AdminStatusBadge } from "./admin-ui/index.js";

function wrap(ui: ReactNode) {
  return render(<AgencyProvider theme={defaultTheme}>{ui}</AgencyProvider>);
}

describe("egms layout primitives", () => {
  it("renders FormErrors", () => {
    wrap(<FormErrors title="Invalid" messages={["Email required"]} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Email required");
  });

  it("hides FormErrors when messages are empty", () => {
    const { container } = wrap(<FormErrors title="Invalid" messages={[]} />);
    expect(container.querySelector(".agency-form-errors")).toBeNull();
  });

  it("renders AdminPageHeader with status", () => {
    wrap(
      <AdminPageHeader
        title="Organizations"
        description="Scoped list"
        actions={<span>Create</span>}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Organizations" }),
    ).toBeInTheDocument();
    wrap(
      <>
        <AdminStatusBadge status="ACTIVE" />
      </>,
    );
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders DataGrid rows", () => {
    wrap(
      <DataGrid
        columns={["ID", "Status"]}
        rows={[["1", "Active"]]}
        empty="No records"
        rowIds={["1"]}
        features={{ search: false, export: false }}
      />,
    );
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("expands accordion sections", async () => {
    const user = userEvent.setup();
    wrap(
      <Accordion
        items={[
          { id: "a", title: "Section A", children: <p>Body A</p> },
          { id: "b", title: "Section B", children: <p>Body B</p> },
        ]}
        defaultValue="a"
      />,
    );
    expect(screen.getByText("Body A")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Section B/i }));
    expect(screen.getByText("Body B")).toBeInTheDocument();
  });
});
