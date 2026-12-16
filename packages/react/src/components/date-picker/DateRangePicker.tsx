"use client";

import React, { useEffect, useState } from "react";
import { useAgencyIntl } from "../../intl/AgencyIntlProvider.js";
import { CalendarGrid } from "./CalendarGrid.js";
import {
  addDays,
  compareDay,
  endOfMonth,
  formatDateRangeValue,
  isDateDisabled,
  isValidDate,
  orderedRange,
  parseDateRangeValue,
  startOfDay,
  startOfMonth,
} from "./date-utils.js";
import { PickerShell } from "./PickerShell.js";
import type {
  DateConstraints,
  DatePickerClassNames,
  DatePickerSize,
  DateRange,
  DisabledDateMatcher,
} from "./types.js";

export type DateRangePreset = {
  id: string;
  label: string;
  getRange: () => DateRange;
};

export type DateRangePickerProps = {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  inline?: boolean;
  monthsToShow?: 1 | 2 | 3;
  /** `true` shows Today, Last 7 Days, and This Month. Pass an array to replace them. */
  presets?: boolean | DateRangePreset[];
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: DisabledDateMatcher;
  disabled?: boolean;
  readOnly?: boolean;
  size?: DatePickerSize;
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  clearable?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  className?: string;
  classNames?: DatePickerClassNames;
  leadingIcon?: React.ReactNode | null;
  trailingIcon?: React.ReactNode;
  weekStartsOn?: 0 | 1;
  locale?: string;
};

const EMPTY_RANGE: DateRange = { start: null, end: null };

function defaultPresets(today = new Date()): DateRangePreset[] {
  const day = startOfDay(today);
  return [
    {
      id: "today",
      label: "Today",
      getRange: () => ({ start: day, end: day }),
    },
    {
      id: "last-7",
      label: "Last 7 Days",
      getRange: () => ({ start: addDays(day, -6), end: day }),
    },
    {
      id: "this-month",
      label: "This Month",
      getRange: () => ({ start: startOfMonth(day), end: endOfMonth(day) }),
    },
  ];
}

function hiddenRangeValue(range: DateRange): string {
  if (!isValidDate(range.start)) return "";
  const start = `${range.start.getFullYear()}-${String(range.start.getMonth() + 1).padStart(2, "0")}-${String(range.start.getDate()).padStart(2, "0")}`;
  if (!isValidDate(range.end)) return start;
  const end = `${range.end.getFullYear()}-${String(range.end.getMonth() + 1).padStart(2, "0")}-${String(range.end.getDate()).padStart(2, "0")}`;
  return `${start}/${end}`;
}

export const DateRangePicker = React.forwardRef<HTMLInputElement, DateRangePickerProps>(
  function DateRangePicker(
    {
      value,
      defaultValue = EMPTY_RANGE,
      onValueChange,
      inline = false,
      monthsToShow = 2,
      presets = true,
      minDate,
      maxDate,
      disabledDates,
      disabled = false,
      readOnly = false,
      size = "md",
      label,
      hint,
      error,
      placeholder = "MM/DD/YYYY – MM/DD/YYYY",
      clearable = false,
      required = false,
      id,
      name,
      className,
      classNames,
      leadingIcon,
      trailingIcon,
      weekStartsOn = 0,
      locale,
    },
    ref,
  ) {
    const intl = useAgencyIntl();
    const resolvedLocale = locale ?? intl.locale;
    const constraints: DateConstraints = { minDate, maxDate, disabledDates };
    const [uncontrolled, setUncontrolled] = useState<DateRange>(defaultValue);
    const selected = value ?? uncontrolled;
    const [open, setOpen] = useState(false);
    const [anchor, setAnchor] = useState<Date | null>(
      isValidDate(selected.start) && !isValidDate(selected.end) ? selected.start : null,
    );
    const [hoverDate, setHoverDate] = useState<Date | null>(null);
    const [visibleMonth, setVisibleMonth] = useState(() =>
      startOfMonth(isValidDate(selected.start) ? selected.start : new Date()),
    );
    const [activeDate, setActiveDate] = useState(() =>
      startOfDay(isValidDate(selected.start) ? selected.start : new Date()),
    );
    const [browseView, setBrowseView] = useState<"day" | "month" | "year">("day");
    const [draft, setDraft] = useState(() => formatDateRangeValue(selected));
    const presetItems = presets === false ? [] : presets === true ? defaultPresets() : presets;

    useEffect(() => {
      setDraft(formatDateRangeValue(selected));
      if (!open && isValidDate(selected.start)) {
        setVisibleMonth(startOfMonth(selected.start));
        setActiveDate(startOfDay(selected.start));
      }
    }, [open, selected]);

    function commit(next: DateRange, close = false) {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
      setDraft(formatDateRangeValue(next));
      if (isValidDate(next.start)) {
        setVisibleMonth(startOfMonth(next.start));
        setActiveDate(startOfDay(next.start));
      }
      if (close) {
        setAnchor(null);
        setHoverDate(null);
        setOpen(false);
      }
    }

    function commitText(text: string) {
      if (!text.trim()) {
        setAnchor(null);
        commit(EMPTY_RANGE);
        return;
      }
      const parsed = parseDateRangeValue(text);
      if (!parsed) {
        setDraft(formatDateRangeValue(selected));
        return;
      }
      if (
        (parsed.start && isDateDisabled(parsed.start, constraints)) ||
        (parsed.end && isDateDisabled(parsed.end, constraints))
      ) {
        setDraft(formatDateRangeValue(selected));
        return;
      }
      setAnchor(parsed.end ? null : parsed.start);
      commit(parsed);
    }

    function selectDay(day: Date) {
      if (isDateDisabled(day, constraints)) return;
      const picked = startOfDay(day);
      if (isValidDate(anchor)) {
        commit(orderedRange(anchor, picked), true);
        return;
      }
      setAnchor(picked);
      commit({ start: picked, end: null });
    }

    function applyPreset(preset: DateRangePreset) {
      const next = preset.getRange();
      const start = isValidDate(next.start) ? startOfDay(next.start) : null;
      const end = isValidDate(next.end) ? startOfDay(next.end) : null;
      if (!start || !end) return;
      if (isDateDisabled(start, constraints) || isDateDisabled(end, constraints)) return;
      const ordered = compareDay(end, start) < 0 ? { start: end, end: start } : { start, end };
      commit(ordered, true);
    }

    function openPanel(next: boolean) {
      if (next) {
        const anchorDate = isValidDate(selected.start) ? selected.start : new Date();
        setBrowseView("day");
        setVisibleMonth(startOfMonth(anchorDate));
        setActiveDate(startOfDay(anchorDate));
        setAnchor(isValidDate(selected.start) && !isValidDate(selected.end) ? selected.start : null);
      }
      setOpen(next);
    }

    return (
      <PickerShell
        inputRef={ref}
        id={id}
        name={name}
        label={label}
        hint={hint}
        error={error}
        placeholder={placeholder}
        size={size}
        disabled={disabled}
        readOnly={readOnly}
        clearable={clearable}
        required={required}
        inline={inline}
        className={className}
        classNames={classNames}
        text={draft}
        onTextChange={setDraft}
        onTextCommit={commitText}
        open={open}
        onOpenChange={openPanel}
        hiddenValue={hiddenRangeValue(selected)}
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        popoverLabel={label ? `${label} calendar` : "Choose date range"}
      >
        <CalendarGrid
          view={browseView}
          onViewChange={setBrowseView}
          visibleMonth={visibleMonth}
          onVisibleMonthChange={setVisibleMonth}
          monthsToShow={monthsToShow}
          rangeStart={isValidDate(selected.start) ? selected.start : null}
          rangeEnd={isValidDate(selected.end) ? selected.end : null}
          previewDate={hoverDate}
          constraints={constraints}
          weekStartsOn={weekStartsOn}
          locale={resolvedLocale}
          activeDate={activeDate}
          onActiveDateChange={setActiveDate}
          onSelectDate={selectDay}
          onSelectMonth={(year, monthIndex) => {
            const next = new Date(year, monthIndex, 1);
            setVisibleMonth(next);
            setActiveDate(next);
            setBrowseView("day");
          }}
          onSelectYear={(year) => {
            const next = new Date(year, visibleMonth.getMonth(), 1);
            setVisibleMonth(next);
            setActiveDate(next);
            setBrowseView("month");
          }}
          onHoverDate={setHoverDate}
          readOnly={readOnly || disabled}
          autoFocus={open && !inline}
        />
        {presetItems.length > 0 ? (
          <div className="agency-datepicker-presets">
            {presetItems.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="agency-datepicker-preset"
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        ) : null}
      </PickerShell>
    );
  },
);
