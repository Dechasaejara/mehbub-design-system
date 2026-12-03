"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { Button, Input, PageFrame, SectionPanel } from "@dechasaejara/react";

export const pageFrameSections: ComponentExampleSection[] = [
  {
    id: "page-frame",
    title: "Page frame",
    description: "Admin page shell ported from egms-admin layout primitives.",
    examples: [
      {
        id: "page-frame-default",
        code: importCode(
          "PageFrame",
          `export default function Example() {
  return (
    <PageFrame
      title="Officers"
      description="Manage enrollment and device access."
      actions={<Button size="sm">Invite</Button>}
    >
      <SectionPanel title="Filters">
        <Input label="Search" placeholder="Name or badge ID" />
      </SectionPanel>
    </PageFrame>
  );
}`,
        ),
        render: (
          <PageFrame
            title="Officers"
            description="Manage enrollment and device access."
            actions={
              <Button size="sm" variant="primary">
                Invite
              </Button>
            }
          >
            <SectionPanel title="Filters">
              <Input label="Search" placeholder="Name or badge ID" />
            </SectionPanel>
          </PageFrame>
        ),
      },
    ],
  },
];
