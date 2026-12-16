"use client";

import React, { useLayoutEffect, useRef } from "react";
import { cx } from "@dechasaejara/utils";
import {
  addDays,
  addMonths,
  buildMonthGrid,
  chunk,
  compareDay,
  dayAriaLabel,
  decadeYears,
  endOfMonth,
  isoDate,
  isBetweenDays,
  isDateDisabled,
  isMonthDisabled,
  isSameDay,
  isSameMonth,
  isValidDate,
  isYearDisabled,
  monthLabel,
  monthNames,
  startOfDay,
  startOfMonth,
  timeSlots,
  weekdayLabels,
  withTime,
} from "./date-utils.js";
import { ChevronIcon } from "./icons.js";
import type { CalendarView, DateConstraints } from "./types.js";

export type CalendarGridProps = {
  view: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  visibleMonth: Date;
  onVisibleMonthChange: (month: Date) => void;
  monthsToShow?: 1 | 2 | 3;
  selectedDate?: Date | null;
  rangeStart?: Date | null;
  rangeEnd?: Date | null;
  previewDate?: Date | null;
  constraints?: DateConstraints;
  weekStartsOn?: 0 | 1;
  locale?: string;
  activeDate: Date;
  onActiveDateChange: (date: Date) => void;
  onSelectDate?: (date: Date) => void;
  onSelectMonth?: (year: number, monthIndex: number) => void;
  onSelectYear?: (year: number) => void;
  onHoverDate?: (date: Date | null) => void;
  showTime?: boolean;
  onSelectTime?: (hours: number, minutes: number) => void;
  timeStep?: number;
  readOnly?: boolean;
  autoFocus?: boolean;
  className?: string;
};

function shiftVisible(
  month: Date,
  view: CalendarView,
  direction: -1 | 1,
): Date {
  if (view === "day") return addMonths(month, direction);
  if (view === "month") return addMonths(month, direction * 12);
  return addMonths(month, direction * 12 * 10);
}

export function CalendarGrid({
  view,
  onViewChange,
  visibleMonth,
  onVisibleMonthChange,
  monthsToShow = 1,
  selectedDate = null,
  rangeStart = null,
  rangeEnd = null,
  previewDate = null,
  constraints = {},
  weekStartsOn = 0,
  locale = "en",
  activeDate,
  onActiveDateChange,
  onSelectDate,
  onSelectMonth,
  onSelectYear,
  onHoverDate,
  showTime = false,
  onSelectTime,
  timeStep = 30,
  readOnly = false,
  autoFocus = false,
  className,
}: CalendarGridProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const count = view === "day" ? monthsToShow : 1;
  const months = Array.from({ length: count }, (_, index) =>
    addMonths(startOfMonth(visibleMonth), index),
  );
  const weekdays = weekdayLabels(locale, weekStartsOn);
  const previewEnd =
    isValidDate(rangeStart) &&
    !isValidDate(rangeEnd) &&
    isValidDate(previewDate)
      ? previewDate
      : null;

  useLayoutEffect(() => {
    if (!autoFocus) return;
    const node = rootRef.current?.querySelector<HTMLElement>(
      "[data-active='true']",
    );
    node?.focus();
  }, [autoFocus, view, activeDate, visibleMonth]);

  function moveActive(next: Date) {
    onActiveDateChange(startOfDay(next));
    const first = startOfMonth(visibleMonth);
    const last = endOfMonth(addMonths(visibleMonth, count - 1));
    if (compareDay(next, first) < 0 || compareDay(next, last) > 0) {
      onVisibleMonthChange(startOfMonth(next));
    }
  }

  function onDayKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (view !== "day") return;
    const key = event.key;
    if (key === "ArrowRight") {
      event.preventDefault();
      moveActive(addDays(activeDate, 1));
    } else if (key === "ArrowLeft") {
      event.preventDefault();
      moveActive(addDays(activeDate, -1));
    } else if (key === "ArrowDown") {
      event.preventDefault();
      moveActive(addDays(activeDate, 7));
    } else if (key === "ArrowUp") {
      event.preventDefault();
      moveActive(addDays(activeDate, -7));
    } else if (key === "Home") {
      event.preventDefault();
      const weekStart = addDays(
        activeDate,
        -((activeDate.getDay() - weekStartsOn + 7) % 7),
      );
      moveActive(weekStart);
    } else if (key === "End") {
      event.preventDefault();
      const weekStart = addDays(
        activeDate,
        -((activeDate.getDay() - weekStartsOn + 7) % 7),
      );
      moveActive(addDays(weekStart, 6));
    } else if (key === "PageUp") {
      event.preventDefault();
      moveActive(addMonths(activeDate, event.shiftKey ? -12 : -1));
    } else if (key === "PageDown") {
      event.preventDefault();
      moveActive(addMonths(activeDate, event.shiftKey ? 12 : 1));
    }
  }

  function selectDay(day: Date) {
    if (readOnly || isDateDisabled(day, constraints)) return;
    onSelectDate?.(startOfDay(day));
  }

  return (
    <div
      ref={rootRef}
      className={cx("agency-datepicker-layout", className)}
      onKeyDown={onDayKeyDown}
      onMouseLeave={() => onHoverDate?.(null)}
    >
      <div className="agency-datepicker-months">
        {months.map((month, index) => (
          <MonthPane
            key={`${month.getFullYear()}-${month.getMonth()}`}
            month={month}
            view={view}
            locale={locale}
            weekdays={weekdays}
            weekStartsOn={weekStartsOn}
            showPrevious={index === 0}
            showNext={index === months.length - 1}
            monthsToShow={count}
            selectedDate={selectedDate}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            previewEnd={previewEnd}
            constraints={constraints}
            activeDate={activeDate}
            readOnly={readOnly}
            onPrevious={() =>
              onVisibleMonthChange(shiftVisible(visibleMonth, view, -1))
            }
            onNext={() =>
              onVisibleMonthChange(shiftVisible(visibleMonth, view, 1))
            }
            onHeading={() => {
              onVisibleMonthChange(startOfMonth(month));
              onViewChange?.(view === "day" ? "month" : "year");
            }}
            onSelectDay={selectDay}
            onHoverDate={onHoverDate}
            onSelectMonth={onSelectMonth}
            onSelectYear={onSelectYear}
            onActiveDateChange={onActiveDateChange}
          />
        ))}
      </div>
      {showTime && view === "day" ? (
        <TimeColumn
          day={isValidDate(selectedDate) ? selectedDate : activeDate}
          selected={selectedDate}
          step={timeStep}
          constraints={constraints}
          readOnly={readOnly}
          onSelectTime={onSelectTime}
        />
      ) : null}
    </div>
  );
}

function MonthPane({
  month,
  view,
  locale,
  weekdays,
  weekStartsOn,
  showPrevious,
  showNext,
  monthsToShow,
  selectedDate,
  rangeStart,
  rangeEnd,
  previewEnd,
  constraints,
  activeDate,
  readOnly,
  onPrevious,
  onNext,
  onHeading,
  onSelectDay,
  onHoverDate,
  onSelectMonth,
  onSelectYear,
  onActiveDateChange,
}: {
  month: Date;
  view: CalendarView;
  locale: string;
  weekdays: string[];
  weekStartsOn: 0 | 1;
  showPrevious: boolean;
  showNext: boolean;
  monthsToShow: number;
  selectedDate: Date | null;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  previewEnd: Date | null;
  constraints: DateConstraints;
  activeDate: Date;
  readOnly: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onHeading: () => void;
  onSelectDay: (day: Date) => void;
  onHoverDate?: (date: Date | null) => void;
  onSelectMonth?: (year: number, monthIndex: number) => void;
  onSelectYear?: (year: number) => void;
  onActiveDateChange: (date: Date) => void;
}) {
  const years = decadeYears(month.getFullYear());
  const heading =
    view === "year"
      ? `${years[0]} – ${years[years.length - 1]}`
      : view === "month"
        ? String(month.getFullYear())
        : monthLabel(month, locale);
  const gridLabel =
    view === "day"
      ? monthLabel(month, locale)
      : view === "month"
        ? String(month.getFullYear())
        : heading;
  const previousLabel =
    view === "day"
      ? "Previous month"
      : view === "month"
        ? "Previous year"
        : "Previous decade";
  const nextLabel =
    view === "day"
      ? "Next month"
      : view === "month"
        ? "Next year"
        : "Next decade";

  return (
    <section className="agency-datepicker-month">
      <div className="agency-datepicker-header">
        {showPrevious ? (
          <button
            type="button"
            className="agency-datepicker-nav"
            aria-label={previousLabel}
            onClick={onPrevious}
          >
            <ChevronIcon direction="left" />
          </button>
        ) : (
          <span className="agency-datepicker-nav-spacer" />
        )}
        {view === "year" ? (
          <span className="agency-datepicker-heading">{heading}</span>
        ) : (
          <button
            type="button"
            className="agency-datepicker-heading"
            onClick={onHeading}
          >
            {heading}
          </button>
        )}
        {showNext ? (
          <button
            type="button"
            className="agency-datepicker-nav"
            aria-label={nextLabel}
            onClick={onNext}
          >
            <ChevronIcon direction="right" />
          </button>
        ) : (
          <span className="agency-datepicker-nav-spacer" />
        )}
      </div>

      {view === "day" ? (
        <div
          role="grid"
          aria-label={gridLabel}
          aria-readonly={readOnly || undefined}
          className="agency-datepicker-grid"
        >
          <div role="row" className="agency-datepicker-weekdays">
            {weekdays.map((label) => (
              <div
                role="columnheader"
                key={label}
                className="agency-datepicker-weekday"
              >
                {label}
              </div>
            ))}
          </div>
          {chunk(buildMonthGrid(month, weekStartsOn), 7).map((week) => (
            <div
              role="row"
              key={week[0] ? isoDate(week[0]) : "empty"}
              className="agency-datepicker-week"
            >
              {week.map((day) => {
                const outside = !isSameMonth(day, month);
                if (outside && monthsToShow > 1) {
                  return (
                    <span
                      key={isoDate(day)}
                      role="gridcell"
                      aria-hidden="true"
                      className="agency-datepicker-day agency-datepicker-day--empty"
                    />
                  );
                }
                return (
                  <DayCell
                    key={isoDate(day)}
                    day={day}
                    locale={locale}
                    outside={outside}
                    readOnly={readOnly}
                    constraints={constraints}
                    selectedDate={selectedDate}
                    rangeStart={rangeStart}
                    rangeEnd={rangeEnd}
                    previewEnd={previewEnd}
                    active={isSameDay(day, activeDate)}
                    onSelect={onSelectDay}
                    onHover={onHoverDate}
                  />
                );
              })}
            </div>
          ))}
        </div>
      ) : null}

      {view === "month" ? (
        <ChooserGrid
          label={gridLabel}
          readOnly={readOnly}
          onMove={(index) =>
            onActiveDateChange(new Date(month.getFullYear(), index, 1))
          }
          items={monthNames(locale).map((label, monthIndex) => {
            const candidate = new Date(month.getFullYear(), monthIndex, 1);
            const disabled = isMonthDisabled(candidate, constraints);
            const selected =
              isValidDate(selectedDate) &&
              selectedDate.getFullYear() === month.getFullYear() &&
              selectedDate.getMonth() === monthIndex;
            return {
              id: `month-${month.getFullYear()}-${monthIndex}`,
              label,
              ariaLabel: monthLabel(candidate, locale),
              disabled,
              selected,
              active:
                activeDate.getFullYear() === month.getFullYear() &&
                activeDate.getMonth() === monthIndex,
              today:
                new Date().getFullYear() === month.getFullYear() &&
                new Date().getMonth() === monthIndex,
              onSelect: () => {
                if (readOnly || disabled) return;
                onSelectMonth?.(month.getFullYear(), monthIndex);
              },
            };
          })}
        />
      ) : null}

      {view === "year" ? (
        <ChooserGrid
          label={gridLabel}
          readOnly={readOnly}
          onMove={(index) => {
            const year = years[index];
            if (year != null) onActiveDateChange(new Date(year, 0, 1));
          }}
          items={years.map((year) => {
            const disabled = isYearDisabled(year, constraints);
            return {
              id: `year-${year}`,
              label: String(year),
              ariaLabel: String(year),
              disabled,
              selected:
                isValidDate(selectedDate) &&
                selectedDate.getFullYear() === year,
              active: activeDate.getFullYear() === year,
              today: new Date().getFullYear() === year,
              onSelect: () => {
                if (readOnly || disabled) return;
                onSelectYear?.(year);
              },
            };
          })}
        />
      ) : null}
    </section>
  );
}

function DayCell({
  day,
  locale,
  outside,
  readOnly,
  constraints,
  selectedDate,
  rangeStart,
  rangeEnd,
  previewEnd,
  active,
  onSelect,
  onHover,
}: {
  day: Date;
  locale: string;
  outside: boolean;
  readOnly: boolean;
  constraints: DateConstraints;
  selectedDate: Date | null;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  previewEnd: Date | null;
  active: boolean;
  onSelect: (day: Date) => void;
  onHover?: (date: Date | null) => void;
}) {
  const today = isSameDay(day, new Date());
  const disabled = readOnly || isDateDisabled(day, constraints);
  const selected =
    (isValidDate(selectedDate) && isSameDay(day, selectedDate)) ||
    (isValidDate(rangeStart) && isSameDay(day, rangeStart)) ||
    (isValidDate(rangeEnd) && isSameDay(day, rangeEnd));
  const inRange = isValidDate(rangeStart)
    ? isValidDate(rangeEnd)
      ? isBetweenDays(day, rangeStart, rangeEnd)
      : isValidDate(previewEnd)
        ? isBetweenDays(day, rangeStart, previewEnd)
        : false
    : false;
  const previewEdge =
    isValidDate(rangeStart) &&
    !isValidDate(rangeEnd) &&
    isValidDate(previewEnd) &&
    isSameDay(day, previewEnd) &&
    !isSameDay(day, rangeStart);

  return (
    <button
      type="button"
      role="gridcell"
      className={cx(
        "agency-datepicker-day",
        outside && "agency-datepicker-day--outside",
        today && "agency-datepicker-day--today",
        (selected || previewEdge) && "agency-datepicker-day--selected",
        inRange && "agency-datepicker-day--in-range",
        disabled && "agency-datepicker-day--disabled",
      )}
      data-date={isoDate(day)}
      data-active={active ? "true" : undefined}
      tabIndex={active ? 0 : -1}
      aria-selected={selected || previewEdge || undefined}
      aria-disabled={disabled || undefined}
      aria-current={today ? "date" : undefined}
      aria-label={dayAriaLabel(day, locale)}
      onClick={() => onSelect(day)}
      onMouseEnter={() => onHover?.(day)}
    >
      {day.getDate()}
    </button>
  );
}

function ChooserGrid({
  label,
  items,
  readOnly,
  onMove,
}: {
  label: string;
  readOnly: boolean;
  onMove?: (index: number) => void;
  items: Array<{
    id: string;
    label: string;
    ariaLabel: string;
    disabled: boolean;
    selected: boolean;
    active: boolean;
    today: boolean;
    onSelect: () => void;
  }>;
}) {
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const columns = 3;
    const current = items.findIndex((item) => item.active);
    if (current < 0) return;
    let next = current;
    if (event.key === "ArrowRight")
      next = Math.min(items.length - 1, current + 1);
    else if (event.key === "ArrowLeft") next = Math.max(0, current - 1);
    else if (event.key === "ArrowDown")
      next = Math.min(items.length - 1, current + columns);
    else if (event.key === "ArrowUp") next = Math.max(0, current - columns);
    else return;
    event.preventDefault();
    onMove?.(next);
  }

  return (
    <div
      role="grid"
      aria-label={label}
      aria-readonly={readOnly || undefined}
      className="agency-datepicker-grid agency-datepicker-grid--chooser"
      onKeyDown={onKeyDown}
    >
      {chunk(items, 3).map((row) => (
        <div
          role="row"
          key={row.map((item) => item.id).join("-")}
          className="agency-datepicker-week"
        >
          {row.map((item) => (
            <button
              key={item.id}
              type="button"
              role="gridcell"
              className={cx(
                "agency-datepicker-day",
                "agency-datepicker-choice",
                item.today && "agency-datepicker-day--today",
                item.selected && "agency-datepicker-day--selected",
                (item.disabled || readOnly) &&
                  "agency-datepicker-day--disabled",
              )}
              data-active={item.active ? "true" : undefined}
              tabIndex={item.active ? 0 : -1}
              aria-selected={item.selected || undefined}
              aria-disabled={item.disabled || readOnly || undefined}
              aria-label={item.ariaLabel}
              onClick={item.onSelect}
            >
              {item.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function TimeColumn({
  day,
  selected,
  step,
  constraints,
  readOnly,
  onSelectTime,
}: {
  day: Date;
  selected: Date | null;
  step: number;
  constraints: DateConstraints;
  readOnly: boolean;
  onSelectTime?: (hours: number, minutes: number) => void;
}) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const slots = timeSlots(step);

  useLayoutEffect(() => {
    const current = listRef.current?.querySelector<HTMLElement>(
      "[aria-selected='true']",
    );
    current?.scrollIntoView?.({ block: "center" });
  }, [selected, step]);

  return (
    <div
      ref={listRef}
      className="agency-datepicker-time"
      role="listbox"
      aria-label="Time"
    >
      {slots.map((slot) => {
        const stamp = withTime(day, slot.hours, slot.minutes);
        const disabled =
          readOnly || isDateDisabled(stamp, constraints, { byTime: true });
        const selectedSlot =
          isValidDate(selected) &&
          selected.getHours() === slot.hours &&
          selected.getMinutes() === slot.minutes;
        return (
          <button
            key={slot.label}
            type="button"
            role="option"
            className={cx(
              "agency-datepicker-time-option",
              selectedSlot && "agency-datepicker-time-option--selected",
            )}
            aria-selected={selectedSlot}
            aria-disabled={disabled || undefined}
            onClick={() => {
              if (disabled) return;
              onSelectTime?.(slot.hours, slot.minutes);
            }}
          >
            {slot.label}
          </button>
        );
      })}
    </div>
  );
}
