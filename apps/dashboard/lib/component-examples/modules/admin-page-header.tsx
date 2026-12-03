"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { AdminPageHeader, AdminStatusBadge, Button } from "@dechasaejara/react";

export const adminPageHeaderSections: ComponentExampleSection[] = [
  {
    id: "admin-page-header",
    title: "Admin page header",
    description: "EGMS list/record headers with status and action slots.",
    examples: [
      {
        id: "admin-page-header-record",
        code: importCode(
          "AdminPageHeader",
          `<AdminPageHeader
  title="License #1042"
  description="Manufacturing facility in Addis Ababa"
  status="PENDING"
  actions={<Button size="sm">Approve</Button>}
/>`,
        ),
        render: (
          <AdminPageHeader
            title="License #1042"
            description="Manufacturing facility in Addis Ababa"
            status="PENDING"
            actions={
              <Button size="sm" variant="primary">
                Approve
              </Button>
            }
            meta={<AdminStatusBadge status="IN_REVIEW" />}
          />
        ),
      },
    ],
  },
];
