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
