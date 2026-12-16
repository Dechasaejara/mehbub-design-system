"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { DataGrid, DEFAULT_QUERY } from "@dechasaejara/react";

const sampleRows = [
  ["EVT-1001", "Licensed", "Active"],
  ["EVT-1002", "Pending", "Draft"],
  ["EVT-1003", "Licensed", "Active"],
];

export const dataGridSections: ComponentExampleSection[] = [
  {
    id: "data-grid",
    title: "Data grid",
    description:
      "Design-system toolbar with server-first query (search, sort, filters, page) or local mode when query is omitted.",
    examples: [
      {
        id: "data-grid-local",
        code: importCode(
          "DataGrid",
          `export default function Example() {
  return (
    <DataGrid
      columns={["ID", "License", "Status"]}
      rows={[
        ["EVT-1001", "Licensed", "Active"],
        ["EVT-1002", "Pending", "Draft"],
      ]}
      empty="No records"
      features={{ filters: true, columnVisibility: true, density: true }}
    />
  );
}`,
        ),
        render: (
          <DataGrid
            columns={["ID", "License", "Status"]}
            rows={sampleRows}
            empty="No records"
            rowIds={["1", "2", "3"]}
            features={{
              filters: true,
              columnVisibility: true,
              density: true,
              refresh: true,
              view: false,
              edit: false,
            }}
          />
        ),
      },
      {
        id: "data-grid-server-query",
        code: importCode(
          "DataGrid, DEFAULT_QUERY",
          `export default function Example() {
  const [query, setQuery] = useState({ ...DEFAULT_QUERY, pageSize: 10 });
  // Parent fetches rows for query (search/sort/filters/page)
  return (
    <DataGrid
      columns={[
        { id: "id", label: "ID", sortable: true },
        { id: "status", label: "Status", filterable: true, filter: "select", filterOptions: ["Active", "Draft"] },
      ]}
      rows={pageRows}
      query={query}
      onQueryChange={setQuery}
      totalItems={totalItems}
      loading={loading}
      empty="No records"
    />
  );
}`,
        ),
        render: (
          <DataGrid
            columns={[
              { id: "id", label: "ID", sortable: true },
              {
                id: "license",
                label: "License",
                sortable: true,
                filterable: true,
              },
              {
                id: "status",
                label: "Status",
                filterable: true,
                filter: "select",
                filterOptions: ["Active", "Draft"],
              },
            ]}
            rows={sampleRows}
            empty="No records"
            rowIds={["1", "2", "3"]}
            query={{ ...DEFAULT_QUERY, pageSize: 10 }}
            onQueryChange={() => undefined}
            totalItems={3}
            features={{
              search: true,
              filters: true,
              sorting: true,
              pagination: true,
              export: false,
              view: false,
              edit: false,
            }}
          />
        ),
      },
    ],
  },
];
