"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { Card, GridCol, LayoutGrid, WorkspacePage } from "@dechasaejara/react";

export const workspacePageSections: ComponentExampleSection[] = [
  {
    id: "workspace-page",
    title: "Workspace page",
    description:
      "Shell-agnostic page chrome with breadcrumb, title, and content stack.",
    examples: [
      {
        id: "workspace-page-default",
        code: importCode(
          "WorkspacePage, LayoutGrid, GridCol, Card",
          `export default function Example() {
  return (
    <WorkspacePage
      title="Brands"
      eyebrow="WORKSPACE"
      description="Manage client brand themes."
      breadcrumb={[{ label: "Workspace" }, { label: "Brands" }]}
    >
      <LayoutGrid>
        <GridCol span={12} md={8}>
          <Card padding="md">Main</Card>
        </GridCol>
        <GridCol span={12} md={4}>
          <Card padding="md">Aside</Card>
        </GridCol>
      </LayoutGrid>
    </WorkspacePage>
  );
}`,
        ),
        render: (
          <div
            style={{
              border: "1px solid var(--border-subtle)",
              borderRadius: 8,
            }}
          >
            <WorkspacePage
              title="Brands"
              eyebrow="WORKSPACE"
              description="Manage client brand themes."
              breadcrumb={[{ label: "Workspace" }, { label: "Brands" }]}
            >
              <LayoutGrid gap="sm">
                <GridCol span={12} md={8}>
                  <Card padding="md">Main</Card>
                </GridCol>
                <GridCol span={12} md={4}>
                  <Card padding="md">Aside</Card>
                </GridCol>
              </LayoutGrid>
            </WorkspacePage>
          </div>
        ),
      },
    ],
  },
];

export const layoutGridSections: ComponentExampleSection[] = [
  {
    id: "layout-grid",
    title: "Layout grid",
    description: "Responsive 12-column grid with span / sm / md / lg / xl.",
    examples: [
      {
        id: "layout-grid-responsive",
        code: importCode(
          "LayoutGrid, GridCol",
          `export default function Example() {
  return (
    <LayoutGrid>
      <GridCol span={12} md={6} lg={4}>A</GridCol>
      <GridCol span={12} md={6} lg={4}>B</GridCol>
      <GridCol span={12} md={12} lg={4}>C</GridCol>
    </LayoutGrid>
  );
}`,
        ),
        render: (
          <LayoutGrid gap="sm">
            <GridCol span={12} md={6} lg={4}>
              <Card padding="sm">A</Card>
            </GridCol>
            <GridCol span={12} md={6} lg={4}>
              <Card padding="sm">B</Card>
            </GridCol>
            <GridCol span={12} md={12} lg={4}>
              <Card padding="sm">C</Card>
            </GridCol>
          </LayoutGrid>
        ),
      },
    ],
  },
];
