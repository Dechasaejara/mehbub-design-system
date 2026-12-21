import React, { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { AgencyProvider, DataGrid, DEFAULT_QUERY } from "../index.js";
import type { DataGridQuery } from "./types.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

function ServerGrid({
  onQueryChange,
  initial = { ...DEFAULT_QUERY, pageSize: 2 },
}: {
  onQueryChange?: (next: DataGridQuery) => void;
  initial?: DataGridQuery;
}) {
  const [query, setQuery] = useState(initial);
  return (
    <DataGrid
      columns={[
        { id: "name", label: "Name", sortable: true, filterable: true },
        {
          id: "status",
          label: "Status",
          filterable: true,
          filter: "select",
          filterOptions: ["Active", "Draft"],
        },
      ]}
      rows={[
        ["Alpha", "Active"],
        ["Beta", "Draft"],
      ]}
      rowIds={["1", "2"]}
      empty="No rows"
      query={query}
      totalItems={4}
      onQueryChange={(next) => {
        setQuery(next);
        onQueryChange?.(next);
      }}
      features={{
        search: true,
        filters: true,
        sorting: true,
        pagination: true,
        export: false,
        view: false,
        edit: false,
        rowNumbers: false,
      }}
    />
  );
}

describe("DataGrid server-first query", () => {
  it("does not client-filter rows when query is controlled", () => {
    withProvider(
      <DataGrid
        columns={[{ id: "name", label: "Name", sortable: true }]}
        rows={[["Alpha"], ["Beta"], ["Gamma"]]}
        rowIds={["1", "2", "3"]}
        empty="No rows"
        query={{ ...DEFAULT_QUERY, search: "zzz" }}
        totalItems={0}
        onQueryChange={() => undefined}
        features={{
          search: true,
          sorting: true,
          pagination: false,
          export: false,
          view: false,
          edit: false,
          rowNumbers: false,
        }}
      />,
    );

    expect(screen.getByText("Alpha")).toBeTruthy();
    expect(screen.getByText("Beta")).toBeTruthy();
    expect(screen.getByText("Gamma")).toBeTruthy();
  });

  it("emits onQueryChange for sort and page", () => {
    const onQueryChange = vi.fn();
    withProvider(<ServerGrid onQueryChange={onQueryChange} />);

    fireEvent.click(screen.getByRole("button", { name: /Name/i }));
    expect(onQueryChange).toHaveBeenCalled();
    const sortCall = onQueryChange.mock.calls.at(-1)?.[0] as DataGridQuery;
    expect(sortCall.sort).toEqual({ columnId: "name", direction: "asc" });
    expect(sortCall.page).toBe(1);

    onQueryChange.mockClear();
    fireEvent.click(screen.getByRole("button", { name: /Next page/i }));
    const pageCall = onQueryChange.mock.calls.at(-1)?.[0] as DataGridQuery;
    expect(pageCall.page).toBe(2);
  });

  it("debounces search into onQueryChange", async () => {
    const onQueryChange = vi.fn();
    withProvider(<ServerGrid onQueryChange={onQueryChange} />);

    const search = screen.getByRole("searchbox", { name: /Search/i });
    fireEvent.change(search, { target: { value: "alp" } });

    await waitFor(
      () => {
        expect(onQueryChange).toHaveBeenCalled();
        const next = onQueryChange.mock.calls.at(-1)?.[0] as DataGridQuery;
        expect(next.search).toBe("alp");
        expect(next.page).toBe(1);
      },
      { timeout: 1000 },
    );
  });

  it("still filters locally when query is omitted", () => {
    withProvider(
      <DataGrid
        columns={[{ id: "name", label: "Name" }]}
        rows={[["Alpha"], ["Beta"]]}
        rowIds={["1", "2"]}
        empty="No rows"
        noResults="No matches"
        features={{
          search: true,
          pagination: false,
          export: false,
          view: false,
          edit: false,
          rowNumbers: false,
        }}
      />,
    );

    const search = screen.getByRole("searchbox", { name: /Search/i });
    fireEvent.change(search, { target: { value: "beta" } });

    return waitFor(() => {
      expect(screen.queryByText("Alpha")).toBeNull();
      expect(screen.getByText("Beta")).toBeTruthy();
    });
  });
});

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("DataGrid density + mobile cards", () => {
  it("locks controlled density and reports changes from the toggle", () => {
    const onDensityChange = vi.fn();
    withProvider(
      <DataGrid
        columns={[{ id: "name", label: "Name" }]}
        rows={[["Alpha"]]}
        rowIds={["1"]}
        empty="No rows"
        density="comfortable"
        showDensityToggle
        onDensityChange={onDensityChange}
        features={{
          search: false,
          pagination: false,
          export: false,
          view: false,
          edit: false,
          rowNumbers: false,
        }}
      />,
    );

    const root = document.querySelector(".agency-data-grid");
    expect(root?.getAttribute("data-density")).toBe("comfortable");
    fireEvent.click(screen.getByRole("button", { name: /Compact/i }));
    expect(onDensityChange).toHaveBeenCalledWith("compact");
    expect(root?.getAttribute("data-density")).toBe("comfortable");
  });

  it("renders mobile card list with label/value pairs when viewport is narrow", async () => {
    mockMatchMedia(true);
    withProvider(
      <DataGrid
        columns={[
          { id: "name", label: "Organization" },
          { id: "region", label: "Region" },
          { id: "status", label: "Status" },
        ]}
        rows={[["Acme Trading", "Addis Ababa", "ACTIVE"]]}
        rowIds={["org-1"]}
        empty="No rows"
        viewHref="/orgs/:id"
        features={{
          search: false,
          pagination: false,
          export: false,
          view: true,
          edit: false,
          rowNumbers: false,
        }}
      />,
    );

    await waitFor(() => {
      expect(
        document
          .querySelector(".agency-data-grid")
          ?.hasAttribute("data-mobile-active"),
      ).toBe(true);
    });

    expect(document.querySelector(".agency-data-grid-cards")).toBeTruthy();
    expect(screen.getByText("Acme Trading")).toBeTruthy();
    expect(
      document.querySelector(".agency-data-grid-card-field dt")?.textContent,
    ).toBe("Region");
    expect(screen.getByText("Addis Ababa")).toBeTruthy();
    expect(
      document.querySelector(".agency-data-grid-card-status"),
    ).toBeTruthy();
    expect(
      document.querySelector(
        '.agency-data-grid-card-footer [data-action="view"]',
      ),
    ).toBeTruthy();
    expect(document.querySelector(".agency-data-grid-table")).toBeNull();
  });

  it("keeps table layout when mobileView is table", () => {
    mockMatchMedia(true);
    withProvider(
      <DataGrid
        columns={[{ id: "name", label: "Name" }]}
        rows={[["Alpha"]]}
        rowIds={["1"]}
        empty="No rows"
        mobileView="table"
        features={{
          search: false,
          pagination: false,
          export: false,
          view: false,
          edit: false,
          rowNumbers: false,
        }}
      />,
    );

    expect(document.querySelector(".agency-data-grid-cards")).toBeNull();
    expect(document.querySelector(".agency-data-grid-table")).toBeTruthy();
  });
});
