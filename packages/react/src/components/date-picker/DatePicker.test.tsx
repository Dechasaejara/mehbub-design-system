import React, { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AgencyProvider } from "../../provider.js";
import { DatePicker, DateRangePicker, type DateRange } from "./index.js";
import {
  buildMonthGrid,
  formatDatePickerValue,
  isDateDisabled,
  parseDatePickerValue,
} from "./date-utils.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

describe("date picker utilities", () => {
  it("formats and parses MM/DD/YYYY without shifting the day", () => {
    const date = new Date(2026, 11, 16, 15, 45);
    expect(formatDatePickerValue(date)).toBe("12/16/2026");
    expect(formatDatePickerValue(date, { withTime: true })).toBe(
      "12/16/2026 03:45 PM",
    );
    expect(parseDatePickerValue("12/16/2026")?.getDate()).toBe(16);
    expect(parseDatePickerValue("02/31/2026")).toBeNull();
    expect(parseDatePickerValue("2026", "year")?.getFullYear()).toBe(2026);
    expect(
      isDateDisabled(new Date(2026, 11, 1), {
        minDate: new Date(2026, 11, 10),
      }),
    ).toBe(true);
  });

  it("builds a Sunday-start grid for December 2026", () => {
    const days = buildMonthGrid(new Date(2026, 11, 1), 0);
    expect(days).toHaveLength(42);
    expect(days[0]?.getMonth()).toBe(10);
    expect(days[0]?.getDate()).toBe(29);
    expect(
      days
        .find((day) => day.getMonth() === 11 && day.getDate() === 1)
        ?.getDay(),
    ).toBe(2);
  });
});

describe("DatePicker", () => {
  it("selects a day from the popover and closes", () => {
    const onValueChange = vi.fn();
    withProvider(
      <DatePicker
        label="Start date"
        locale="en-US"
        value={new Date(2026, 11, 16)}
        onValueChange={onValueChange}
      />,
    );

    fireEvent.click(screen.getByRole("textbox", { name: "Start date" }));
    fireEvent.click(
      screen.getByRole("gridcell", { name: /December 18, 2026/ }),
    );

    const next = onValueChange.mock.calls.at(-1)?.[0] as Date;
    expect(next.getFullYear()).toBe(2026);
    expect(next.getMonth()).toBe(11);
    expect(next.getDate()).toBe(18);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("moves focus with arrow keys and ignores disabled dates", () => {
    const onValueChange = vi.fn();
    withProvider(
      <DatePicker
        label="Window"
        locale="en-US"
        value={new Date(2026, 11, 16)}
        onValueChange={onValueChange}
        disabledDates={[new Date(2026, 11, 17)]}
        minDate={new Date(2026, 11, 10)}
      />,
    );

    fireEvent.click(screen.getByRole("textbox", { name: "Window" }));
    const current = screen.getByRole("gridcell", { name: /December 16, 2026/ });
    expect(current).toHaveFocus();
    onValueChange.mockClear();
    fireEvent.keyDown(current, { key: "ArrowRight" });
    const blocked = screen.getByRole("gridcell", { name: /December 17, 2026/ });
    expect(blocked).toHaveFocus();
    expect(blocked).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(blocked);
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.keyDown(blocked, { key: "ArrowRight" });
    fireEvent.click(
      screen.getByRole("gridcell", { name: /December 18, 2026/ }),
    );
    expect((onValueChange.mock.calls.at(-1)?.[0] as Date).getDate()).toBe(18);
  });

  it("closes on Escape and clears the value", () => {
    function Harness() {
      const [value, setValue] = useState<Date | null>(new Date(2026, 11, 16));
      return (
        <DatePicker
          label="Start date"
          locale="en-US"
          value={value}
          onValueChange={setValue}
          clearable
        />
      );
    }
    withProvider(<Harness />);
    fireEvent.click(screen.getByRole("textbox", { name: "Start date" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("textbox", { name: "Start date" })).toHaveValue("");
  });

  it("renders an inline month grid without a text field", () => {
    withProvider(
      <DatePicker
        inline
        locale="en-US"
        label="Booking"
        defaultValue={new Date(2026, 11, 16)}
      />,
    );
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByRole("grid", { name: /December 2026/ })).toBeTruthy();
    expect(
      screen.getByRole("gridcell", { name: /December 16, 2026/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("selects a month and a year from dedicated views", () => {
    const onMonth = vi.fn();
    const onYear = vi.fn();
    withProvider(
      <div>
        <DatePicker
          view="month"
          locale="en-US"
          label="Fiscal month"
          onValueChange={onMonth}
          value={new Date(2026, 5, 1)}
        />
        <DatePicker
          view="year"
          locale="en-US"
          label="Fiscal year"
          onValueChange={onYear}
          value={new Date(2026, 0, 1)}
        />
      </div>,
    );
    fireEvent.click(screen.getByRole("textbox", { name: "Fiscal month" }));
    fireEvent.click(screen.getByRole("gridcell", { name: /March 2026/ }));
    expect((onMonth.mock.calls.at(-1)?.[0] as Date).getMonth()).toBe(2);
    fireEvent.click(screen.getByRole("textbox", { name: "Fiscal year" }));
    fireEvent.click(screen.getByRole("gridcell", { name: "2028" }));
    expect((onYear.mock.calls.at(-1)?.[0] as Date).getFullYear()).toBe(2028);
  });

  it("commits a time from the time list", () => {
    const onValueChange = vi.fn();
    withProvider(
      <DatePicker
        label="Appointment"
        showTimeSelect
        value={new Date(2026, 11, 16, 9, 0)}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(screen.getByRole("textbox", { name: "Appointment" }));
    fireEvent.click(screen.getByRole("option", { name: "02:30 PM" }));
    const next = onValueChange.mock.calls.at(-1)?.[0] as Date;
    expect(next.getHours()).toBe(14);
    expect(next.getMinutes()).toBe(30);
    expect(next.getDate()).toBe(16);
  });
});

describe("DateRangePicker", () => {
  it("selects a range and applies a preset", () => {
    const onValueChange = vi.fn();
    function Harness() {
      const [value, setValue] = useState<DateRange>({
        start: new Date(2026, 11, 8),
        end: new Date(2026, 11, 9),
      });
      return (
        <DateRangePicker
          label="Reporting period"
          monthsToShow={1}
          locale="en-US"
          value={value}
          onValueChange={(next) => {
            setValue(next);
            onValueChange(next);
          }}
        />
      );
    }
    withProvider(<Harness />);
    fireEvent.click(screen.getByRole("textbox", { name: "Reporting period" }));
    fireEvent.click(
      screen.getByRole("gridcell", { name: "December 10, 2026" }),
    );
    const started = onValueChange.mock.calls.at(-1)?.[0] as {
      start: Date;
      end: Date | null;
    };
    expect(started.start.getDate()).toBe(10);
    expect(started.end).toBeNull();
    fireEvent.click(
      screen.getByRole("gridcell", { name: "December 12, 2026" }),
    );
    const finished = onValueChange.mock.calls.at(-1)?.[0] as {
      start: Date;
      end: Date;
    };
    expect(finished.start.getDate()).toBe(10);
    expect(finished.end.getDate()).toBe(12);

    fireEvent.click(screen.getByRole("textbox", { name: "Reporting period" }));
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    const preset = onValueChange.mock.calls.at(-1)?.[0] as {
      start: Date;
      end: Date;
    };
    expect(preset.start.getFullYear()).toBe(preset.end.getFullYear());
    expect(preset.start.getMonth()).toBe(preset.end.getMonth());
    expect(preset.start.getDate()).toBe(preset.end.getDate());
  });
});
