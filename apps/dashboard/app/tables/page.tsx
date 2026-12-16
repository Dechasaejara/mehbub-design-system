"use client";

import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DataGrid,
  Tag,
  type DataGridColumn,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../_components/WorkspaceRoute";

const COLUMNS: DataGridColumn[] = [
  { id: "name", label: "Name", sortable: true, minWidth: "180px" },
  { id: "status", label: "Status", sortable: true, minWidth: "110px" },
  { id: "owners", label: "Owners", sortable: true, align: "right", minWidth: "90px" },
  { id: "updated", label: "Updated", sortable: true, minWidth: "120px" },
];

const rows = [
  [
    "Brand library",
    <Tag key="s1" size="sm" tone="green">
      active
    </Tag>,
    "4",
    "Today",
  ],
  [
    "Component studio",
    <Tag key="s2" size="sm" tone="green">
      active
    </Tag>,
    "6",
    "Yesterday",
  ],
  [
    "Token export",
    <Tag key="s3" size="sm" tone="amber">
      paused
    </Tag>,
    "2",
    "2 days ago",
  ],
  [
    "Charts kit",
    <Tag key="s4" size="sm" tone="neutral">
      draft
    </Tag>,
    "3",
    "This week",
  ],
];

export default function TablesPage() {
  return (
    <WorkspaceRoute
      title="Tables"
      eyebrow="CHARTS & TABLES"
      description="Mehbub-style data table canvas powered by DataGrid."
    >
      <Card variant="outlined" padding="md">
        <CardHeader>
          <CardTitle>Workspace projects</CardTitle>
          <CardDescription>
            Sortable catalog rows with status badges{" "}
            <Badge tone="success" value="Live" />
          </CardDescription>
        </CardHeader>
        <DataGrid
          columns={COLUMNS}
          rows={rows}
          empty="No projects yet."
          features={{
            search: true,
            sorting: true,
            pagination: false,
            rowNumbers: true,
          }}
        />
      </Card>
    </WorkspaceRoute>
  );
}
