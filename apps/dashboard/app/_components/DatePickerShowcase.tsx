"use client";

import { useState, type ReactNode } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DatePicker,
  DateRangePicker,
  Stack,
  formatDatePickerValue,
  formatDateRangeValue,
  type DateRange,
} from "@dechasaejara/react";

const INITIAL = new Date(2026, 11, 16);
const BLOCKED = new Date(2026, 11, 25);

function readoutDate(
  value: Date | null,
  withTime = false,
  view?: "day" | "month" | "year",
) {
  const text = formatDatePickerValue(value, { withTime, view });
  return text || "None";
}

function VariantCard({
  title,
  description,
  code,
  readout,
  children,
}: {
  title: string;
  description: string;
  code: string;
  readout: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  async function toggleCode() {
    const next = !showCode;
    setShowCode(next);
    if (!next) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Card variant="outlined" padding="md">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <Stack gap="md">
        {children}
        <p className="agency-muted" style={{ margin: 0 }}>
          Selected: {readout}
        </p>
        <div>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => void toggleCode()}
          >
            {showCode ? (copied ? "Copied JSX" : "Hide JSX") : "Copy JSX"}
          </Button>
        </div>
        {showCode ? (
          <pre className="mehbub-layout-demo-code">{code}</pre>
        ) : null}
      </Stack>
    </Card>
  );
}

function DefaultVariant() {
  const [value, setValue] = useState<Date | null>(INITIAL);
  const code = `<DatePicker
  label="Start date"
  value={value}
  onValueChange={setValue}
  clearable
  hint="Format: MM/DD/YYYY"
/>`;
  return (
    <VariantCard
      title="1. Single date"
      description="Text field in MM/DD/YYYY. The calendar popover supports month and year quick switch."
      code={code}
      readout={readoutDate(value)}
    >
      <DatePicker
        label="Start date"
        value={value}
        onValueChange={setValue}
        clearable
        hint="Format: MM/DD/YYYY"
      />
    </VariantCard>
  );
}

function InlineVariant() {
  const [value, setValue] = useState<Date | null>(INITIAL);
  const code = `<DatePicker inline label="Booking" value={value} onValueChange={setValue} />`;
  return (
    <VariantCard
      title="2. Inline calendar"
      description="Always-visible calendar card for sidebars, booking widgets, and filters."
      code={code}
      readout={readoutDate(value)}
    >
      <DatePicker
        inline
        label="Booking"
        value={value}
        onValueChange={setValue}
      />
    </VariantCard>
  );
}

function MultiMonthVariant() {
  const [value, setValue] = useState<Date | null>(INITIAL);
  const code = `<DatePicker
  label="Travel date"
  monthsToShow={2}
  value={value}
  onValueChange={setValue}
/>`;
  return (
    <VariantCard
      title="3. Multiple months"
      description="Two or three months stay in sync. Set monthsToShow to 2 or 3."
      code={code}
      readout={readoutDate(value)}
    >
      <DatePicker
        label="Travel date"
        monthsToShow={2}
        value={value}
        onValueChange={setValue}
      />
    </VariantCard>
  );
}

function RangeVariant() {
  const [value, setValue] = useState<DateRange>({ start: null, end: null });
  const code = `<DateRangePicker
  label="Reporting period"
  monthsToShow={2}
  value={value}
  onValueChange={setValue}
/>`;
  return (
    <VariantCard
      title="4. Date range"
      description="First click sets the start, second sets the end. Hover previews the range. Presets: Today, Last 7 Days, This Month."
      code={code}
      readout={formatDateRangeValue(value) || "None"}
    >
      <DateRangePicker
        label="Reporting period"
        monthsToShow={2}
        value={value}
        onValueChange={setValue}
      />
    </VariantCard>
  );
}

function DateTimeVariant() {
  const [value, setValue] = useState<Date | null>(
    new Date(2026, 11, 16, 9, 30),
  );
  const code = `<DatePicker
  label="Appointment"
  showTimeSelect
  value={value}
  onValueChange={setValue}
/>`;
  return (
    <VariantCard
      title="5. Date and time"
      description="Calendar plus a scrollable HH:MM AM/PM column. Choosing a time commits the value."
      code={code}
      readout={readoutDate(value, true)}
    >
      <DatePicker
        label="Appointment"
        showTimeSelect
        value={value}
        onValueChange={setValue}
      />
    </VariantCard>
  );
}

function MonthYearVariant() {
  const [month, setMonth] = useState<Date | null>(new Date(2026, 11, 1));
  const [year, setYear] = useState<Date | null>(new Date(2026, 0, 1));
  const code = `<DatePicker view="month" label="Fiscal month" value={month} onValueChange={setMonth} />
<DatePicker view="year" label="Fiscal year" value={year} onValueChange={setYear} />`;
  return (
    <VariantCard
      title="6. Month and year"
      description="A 3×4 month grid and a decade year grid for financial and reporting filters."
      code={code}
      readout={`${readoutDate(month, false, "month")} · ${readoutDate(year, false, "year")}`}
    >
      <DatePicker
        view="month"
        label="Fiscal month"
        value={month}
        onValueChange={setMonth}
      />
      <DatePicker
        view="year"
        label="Fiscal year"
        value={year}
        onValueChange={setYear}
      />
    </VariantCard>
  );
}

function ConstraintsVariant() {
  const [value, setValue] = useState<Date | null>(INITIAL);
  const code = `<DatePicker
  label="Window"
  size="sm"
  minDate={new Date(2026, 11, 1)}
  maxDate={new Date(2026, 11, 31)}
  disabledDates={[new Date(2026, 11, 25)]}
  value={value}
  onValueChange={setValue}
/>
<DatePicker label="Locked" defaultValue={new Date(2026, 11, 16)} readOnly />
<DatePicker label="Unavailable" disabled />`;
  return (
    <VariantCard
      title="7. Constraints and states"
      description="minDate, maxDate, disabledDates, disabled, readOnly, and sm / md / lg sizes."
      code={code}
      readout={readoutDate(value)}
    >
      <DatePicker
        label="Window"
        size="sm"
        minDate={new Date(2026, 11, 1)}
        maxDate={new Date(2026, 11, 31)}
        disabledDates={[BLOCKED]}
        value={value}
        onValueChange={setValue}
        hint="December 2026, except the 25th"
      />
      <DatePicker label="Medium" size="md" defaultValue={INITIAL} />
      <DatePicker label="Large" size="lg" defaultValue={INITIAL} />
      <DatePicker label="Locked" defaultValue={INITIAL} readOnly />
      <DatePicker label="Unavailable" disabled />
    </VariantCard>
  );
}

export function DatePickerShowcase() {
  return (
    <Stack gap="lg">
      <DefaultVariant />
      <InlineVariant />
      <MultiMonthVariant />
      <RangeVariant />
      <DateTimeVariant />
      <MonthYearVariant />
      <ConstraintsVariant />
    </Stack>
  );
}
