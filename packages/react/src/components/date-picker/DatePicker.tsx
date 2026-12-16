"use client";

import React, { useEffect, useState } from "react";
import { useAgencyIntl } from "../../intl/AgencyIntlProvider.js";
import { CalendarGrid } from "./CalendarGrid.js";
import {
  formatDatePickerValue,
  hiddenDateValue,
  isDateDisabled,
  isMonthDisabled,
  isValidDate,
  isYearDisabled,
  parseDatePickerValue,
  startOfDay,
  startOfMonth,
  withTime,
} from "./date-utils.js";
import { PickerShell } from "./PickerShell.js";
import type {
  CalendarView,
  DateConstraints,
  DatePickerClassNames,
  DatePickerSize,
  DisabledDateMatcher,
} from "./types.js";

export type DatePickerProps = {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  /** Always-visible calendar, without the text trigger. */
  inline?: boolean;
  /** Side-by-side months in day view. */
  monthsToShow?: 1 | 2 | 3;
  showTimeSelect?: boolean;
  /** Minutes between time options. Defaults to 30. */
  timeStep?: number;
  /** `day` is the calendar. `month` and `year` are dedicated choosers. */
  view?: CalendarView;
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
  /** Pass `null` to hide the leading icon. */
  leadingIcon?: React.ReactNode | null;
  trailingIcon?: React.ReactNode;
  weekStartsOn?: 0 | 1;
  locale?: string;
};

function placeholderFor(view: CalendarView, withTime: boolean) {
  if (view === "year") return "YYYY";
  if (view === "month") return "Month YYYY";
  if (withTime) return "MM/DD/YYYY hh:mm AA";
  return "MM/DD/YYYY";
}

export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  function DatePicker(
    {
      value,
      defaultValue = null,
      onValueChange,
      inline = false,
      monthsToShow = 1,
      showTimeSelect = false,
      timeStep = 30,
      view = "day",
      minDate,
      maxDate,
      disabledDates,
      disabled = false,
      readOnly = false,
      size = "md",
      label,
      hint,
      error,
      placeholder,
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
    const includeTime = showTimeSelect && view === "day";
    const constraints: DateConstraints = { minDate, maxDate, disabledDates };
    const [uncontrolled, setUncontrolled] = useState<Date | null>(defaultValue);
    const selected = value !== undefined ? value : uncontrolled;
    const [open, setOpen] = useState(false);
    const [browseView, setBrowseView] = useState<CalendarView>(view);
    const [visibleMonth, setVisibleMonth] = useState(() =>
      startOfMonth(isValidDate(selected) ? selected : new Date()),
    );
    const [activeDate, setActiveDate] = useState(() =>
      startOfDay(isValidDate(selected) ? selected : new Date()),
    );
    const [draft, setDraft] = useState(() =>
      formatDatePickerValue(selected, {
        view,
        withTime: includeTime,
        locale: resolvedLocale,
      }),
    );

    useEffect(() => {
      setBrowseView(view);
    }, [view]);

    useEffect(() => {
      setDraft(
        formatDatePickerValue(isValidDate(selected) ? selected : null, {
          view,
          withTime: includeTime,
          locale: resolvedLocale,
        }),
      );
      if (isValidDate(selected) && !open) {
        setVisibleMonth(startOfMonth(selected));
        setActiveDate(startOfDay(selected));
      }
    }, [open, resolvedLocale, selected, view, includeTime]);

    function commit(next: Date | null) {
      const safe = isValidDate(next) ? next : null;
      if (value === undefined) setUncontrolled(safe);
      onValueChange?.(safe);
      setDraft(
        formatDatePickerValue(safe, {
          view,
          withTime: includeTime,
          locale: resolvedLocale,
        }),
      );
      if (safe) {
        setVisibleMonth(startOfMonth(safe));
        setActiveDate(startOfDay(safe));
      }
    }

    function commitText(text: string) {
      if (!text.trim()) {
        commit(null);
        return;
      }
      const parsed = parseDatePickerValue(text, view);
      if (
        !parsed ||
        isDateDisabled(parsed, constraints, { byTime: includeTime })
      ) {
        setDraft(
          formatDatePickerValue(isValidDate(selected) ? selected : null, {
            view,
            withTime: includeTime,
            locale: resolvedLocale,
          }),
        );
        return;
      }
      commit(includeTime ? parsed : startOfDay(parsed));
    }

    function selectDay(day: Date) {
      if (includeTime) {
        const hours = isValidDate(selected) ? selected.getHours() : 0;
        const minutes = isValidDate(selected) ? selected.getMinutes() : 0;
        commit(withTime(day, hours, minutes));
        return;
      }
      commit(startOfDay(day));
      setOpen(false);
    }

    function selectMonth(year: number, monthIndex: number) {
      const next = new Date(year, monthIndex, 1);
      if (isMonthDisabled(next, constraints)) return;
      if (view === "month") {
        commit(next);
        setOpen(false);
        return;
      }
      setVisibleMonth(next);
      setActiveDate(next);
      setBrowseView("day");
    }

    function selectYear(year: number) {
      if (isYearDisabled(year, constraints)) return;
      if (view === "year") {
        commit(new Date(year, 0, 1));
        setOpen(false);
        return;
      }
      const next = new Date(year, visibleMonth.getMonth(), 1);
      setVisibleMonth(next);
      setActiveDate(next);
      setBrowseView("month");
    }

    function selectTime(hours: number, minutes: number) {
      const base = isValidDate(selected) ? selected : activeDate;
      const next = withTime(base, hours, minutes);
      if (isDateDisabled(next, constraints, { byTime: true })) return;
      commit(next);
      setOpen(false);
    }

    function openPanel(next: boolean) {
      if (next) {
        const anchor = isValidDate(selected) ? selected : new Date();
        setBrowseView(view);
        setVisibleMonth(startOfMonth(anchor));
        setActiveDate(startOfDay(anchor));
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
        placeholder={placeholder ?? placeholderFor(view, includeTime)}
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
        hiddenValue={hiddenDateValue(
          isValidDate(selected) ? selected : null,
          view,
          includeTime,
        )}
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        popoverLabel={label ? `${label} calendar` : "Choose date"}
      >
        <CalendarGrid
          view={browseView}
          onViewChange={setBrowseView}
          visibleMonth={visibleMonth}
          onVisibleMonthChange={setVisibleMonth}
          monthsToShow={monthsToShow}
          selectedDate={isValidDate(selected) ? selected : null}
          constraints={constraints}
          weekStartsOn={weekStartsOn}
          locale={resolvedLocale}
          activeDate={activeDate}
          onActiveDateChange={setActiveDate}
          onSelectDate={selectDay}
          onSelectMonth={selectMonth}
          onSelectYear={selectYear}
          showTime={includeTime}
          timeStep={timeStep}
          onSelectTime={selectTime}
          readOnly={readOnly || disabled}
          autoFocus={open && !inline}
        />
      </PickerShell>
    );
  },
);
