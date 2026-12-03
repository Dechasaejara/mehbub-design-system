"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { DataGrid } from "@dechasaejara/react";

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
      "Searchable, sortable table shell with pagination and column filters (ported from egms-admin).",
    examples: [
      {
        id: "data-grid-default",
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
            }}
          />
        ),
      },
    ],
  },
];
