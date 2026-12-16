"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import { DatePicker, DateRangePicker } from "@dechasaejara/react";

const start = new Date(2026, 11, 16);

export const datePickerSections: ComponentExampleSection[] = [
  {
    id: "date-picker",
    title: "Date picker",
    description:
      "Popover calendar with a MM/DD/YYYY field. The full studio, including range, time, and month views, is on the Date picker studio page.",
    examples: [
      {
        id: "date-picker-default",
        title: "Single date",
        code: importCode(
          "DatePicker",
          `export default function Example() {
  return (
    <DatePicker
      label="Start date"
      defaultValue={new Date(2026, 11, 16)}
      hint="Format: MM/DD/YYYY"
      clearable
    />
  );
}`,
        ),
        render: (
          <div className="detail-demo-field">
            <DatePicker
              label="Start date"
              defaultValue={start}
              hint="Format: MM/DD/YYYY"
              clearable
            />
          </div>
        ),
      },
      {
        id: "date-picker-inline",
        title: "Inline",
        code: importCode(
          "DatePicker",
          `export default function Example() {
  return <DatePicker inline label="Booking" defaultValue={new Date(2026, 11, 16)} />;
}`,
        ),
        render: <DatePicker inline label="Booking" defaultValue={start} />,
      },
    ],
  },
];

export const dateRangePickerSections: ComponentExampleSection[] = [
  {
    id: "date-range",
    title: "Date range",
    description:
      "Pick a start and end date. Hover previews the in-between days, and presets fill common ranges.",
    examples: [
      {
        id: "date-range-default",
        title: "Range with presets",
        code: importCode(
          "DateRangePicker",
          `export default function Example() {
  return <DateRangePicker label="Reporting period" monthsToShow={2} />;
}`,
        ),
        render: (
          <div className="detail-demo-field">
            <DateRangePicker label="Reporting period" monthsToShow={2} />
          </div>
        ),
      },
    ],
  },
];
