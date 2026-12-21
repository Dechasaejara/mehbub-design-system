"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DataGrid,
  DEFAULT_QUERY,
  Tag,
  type DataGridColumn,
  type DataGridQuery,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const COLUMNS: DataGridColumn[] = [
  {
    id: "name",
    label: "Name",
    sortable: true,
    filterable: true,
    minWidth: "180px",
  },
  {
    id: "status",
    label: "Status",
    sortable: true,
    filterable: true,
    filter: "select",
    filterOptions: ["active", "paused", "draft"],
    minWidth: "110px",
  },
  {
    id: "owners",
    label: "Owners",
    sortable: true,
    align: "right",
    minWidth: "90px",
  },
  { id: "updated", label: "Updated", sortable: true, minWidth: "120px" },
];

type ProjectRow = {
  id: string;
  name: string;
  status: "active" | "paused" | "draft";
  owners: number;
  updated: string;
};

const ALL_ROWS: ProjectRow[] = [
  {
    id: "1",
    name: "Brand library",
    status: "active",
    owners: 4,
    updated: "Today",
  },
  {
    id: "2",
    name: "Component studio",
    status: "active",
    owners: 6,
    updated: "Yesterday",
  },
  {
    id: "3",
    name: "Token export",
    status: "paused",
    owners: 2,
    updated: "2 days ago",
  },
  {
    id: "4",
    name: "Charts kit",
    status: "draft",
    owners: 3,
    updated: "This week",
  },
  {
    id: "5",
    name: "Shell chrome",
    status: "active",
    owners: 5,
    updated: "Today",
  },
  {
    id: "6",
    name: "Form select studio",
    status: "draft",
    owners: 2,
    updated: "Last week",
  },
  {
    id: "7",
    name: "Navs & Tabs",
    status: "active",
    owners: 3,
    updated: "Yesterday",
  },
  {
    id: "8",
    name: "Modals studio",
    status: "paused",
    owners: 1,
    updated: "3 days ago",
  },
  {
    id: "9",
    name: "Loading pages",
    status: "active",
    owners: 2,
    updated: "Today",
  },
  {
    id: "10",
    name: "EGMS brand pack",
    status: "active",
    owners: 4,
    updated: "This week",
  },
  {
    id: "11",
    name: "Data grid query",
    status: "draft",
    owners: 3,
    updated: "Today",
  },
  {
    id: "12",
    name: "Theme accents",
    status: "paused",
    owners: 2,
    updated: "Yesterday",
  },
];

function statusTag(status: ProjectRow["status"]) {
  const tone =
    status === "active" ? "green" : status === "paused" ? "amber" : "neutral";
  return (
    <Tag size="sm" tone={tone}>
      {status}
    </Tag>
  );
}

function applyServerQuery(rows: ProjectRow[], query: DataGridQuery) {
  const search = query.search.trim().toLocaleLowerCase();
  let next = rows.filter((row) => {
    if (search) {
      const haystack =
        `${row.name} ${row.status} ${row.updated}`.toLocaleLowerCase();
      if (!haystack.includes(search)) return false;
    }
    for (const [columnId, value] of Object.entries(query.filters)) {
      const filter = value.trim().toLocaleLowerCase();
      if (!filter) continue;
      if (columnId === "status" && row.status !== filter) return false;
      if (
        columnId === "name" &&
        !row.name.toLocaleLowerCase().includes(filter)
      ) {
        return false;
      }
    }
    return true;
  });

  if (query.sort) {
    const { columnId, direction } = query.sort;
    next = [...next].sort((left, right) => {
      const leftValue = left[columnId as keyof ProjectRow];
      const rightValue = right[columnId as keyof ProjectRow];
      const result =
        typeof leftValue === "number" && typeof rightValue === "number"
          ? leftValue - rightValue
          : String(leftValue).localeCompare(String(rightValue));
      return direction === "asc" ? result : -result;
    });
  }

  const totalItems = next.length;
  const start = (query.page - 1) * query.pageSize;
  const pageRows = next.slice(start, start + query.pageSize);
  return { totalItems, pageRows };
}

export default function TablesPage() {
  const [query, setQuery] = useState<DataGridQuery>({
    ...DEFAULT_QUERY,
    pageSize: 5,
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(() => applyServerQuery(ALL_ROWS, query));

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => {
      setResult(applyServerQuery(ALL_ROWS, query));
      setLoading(false);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [query]);

  const gridRows = useMemo(
    () =>
      result.pageRows.map((row) => [
        row.name,
        statusTag(row.status),
        String(row.owners),
        row.updated,
      ]),
    [result.pageRows],
  );

  return (
    <WorkspaceRoute
      title="Tables"
      eyebrow="CHARTS & TABLES"
      description="Server-first DataGrid: parent owns query (search, sort, filters, page)."
    >
      <Card variant="outlined" padding="md">
        <CardHeader>
          <CardTitle>Workspace projects</CardTitle>
          <CardDescription>
            Controlled <code>query</code> + <code>onQueryChange</code> with a
            mock server delay <Badge tone="success" value="Live" />
          </CardDescription>
        </CardHeader>
        <DataGrid
          columns={COLUMNS}
          rows={gridRows}
          rowIds={result.pageRows.map((row) => row.id)}
          empty="No projects yet."
          noResults="No projects match this query."
          query={query}
          onQueryChange={setQuery}
          totalItems={result.totalItems}
          loading={loading}
          initialPageSize={5}
          pageSizeOptions={[5, 10, 25]}
          features={{
            search: true,
            filters: true,
            sorting: true,
            pagination: true,
            rowNumbers: true,
            export: false,
            view: false,
            edit: false,
          }}
        />
      </Card>
    </WorkspaceRoute>
  );
}
