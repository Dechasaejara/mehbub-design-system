"use client";

import { DatePickerShowcase } from "../../_components/DatePickerShowcase";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

export default function DatePickerStudioPage() {
  return (
    <WorkspaceRoute
      title="Date picker"
      eyebrow="FORMS"
      description="Popover, inline, multi-month, range, time, and month or year calendars. Colors follow the active theme."
      breadcrumb={[
        { label: "Workspace", href: "/" },
        { label: "Forms", href: "/forms" },
        { label: "Date picker" },
      ]}
    >
      <DatePickerShowcase />
    </WorkspaceRoute>
  );
}
