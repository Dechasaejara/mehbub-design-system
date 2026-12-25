"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import {
  Alert,
  Button,
  Drawer,
  EmptyState,
  FileUpload,
  Pagination,
  Separator,
  Skeleton,
  Slider,
} from "@dechasaejara/react";
import { useState } from "react";

function PaginationExample() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={4} onPageChange={setPage} />;
}

function DrawerExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Filters">
        <p>Narrow the current list.</p>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </Drawer>
    </>
  );
}

export const alertSections: ComponentExampleSection[] = [
  {
    id: "tones",
    title: "Tones",
    examples: [
      {
        id: "alert-tones",
        code: importCode(
          "Alert",
          `export default function Example() {\n  return <Alert tone="warning" title="Trial ending">Your trial ends in 3 days.</Alert>;\n}`,
        ),
        render: (
          <Alert tone="warning" title="Trial ending">
            Your trial ends in 3 days.
          </Alert>
        ),
      },
    ],
  },
];

export const emptyStateSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "empty-state-default",
        code: importCode(
          "EmptyState",
          `export default function Example() {\n  return <EmptyState title="No projects yet" description="Create a project to get started." action={<Button>Create project</Button>} />;\n}`,
        ),
        render: (
          <EmptyState
            title="No projects yet"
            description="Create a project to get started."
            action={<Button>Create project</Button>}
          />
        ),
      },
    ],
  },
];

export const skeletonSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "skeleton-default",
        code: importCode(
          "Skeleton",
          `export default function Example() {\n  return <Skeleton />;\n}`,
        ),
        render: <Skeleton />,
      },
    ],
  },
];

export const separatorSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "separator-default",
        code: importCode(
          "Separator",
          `export default function Example() {\n  return <Separator />;\n}`,
        ),
        render: <Separator />,
      },
    ],
  },
];

export const paginationSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "pagination-default",
        code: importCode(
          "Pagination",
          `export default function Example() {\n  return <Pagination page={1} pageCount={4} onPageChange={() => undefined} />;\n}`,
        ),
        render: <PaginationExample />,
      },
    ],
  },
];

export const sliderSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "slider-default",
        code: importCode(
          "Slider",
          `export default function Example() {\n  return <Slider label="Volume" defaultValue={40} />;\n}`,
        ),
        render: <Slider label="Volume" defaultValue={40} />,
      },
    ],
  },
];

export const fileUploadSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "file-upload-default",
        code: importCode(
          "FileUpload",
          `export default function Example() {\n  return <FileUpload label="Choose a file" />;\n}`,
        ),
        render: <FileUpload label="Choose a file" hint="PDF or image." />,
      },
    ],
  },
];

export const drawerSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    examples: [
      {
        id: "drawer-default",
        code: importCode(
          "Drawer",
          `export default function Example() {\n  return <Drawer title="Filters">Filter controls</Drawer>;\n}`,
        ),
        render: <DrawerExample />,
      },
    ],
  },
];
