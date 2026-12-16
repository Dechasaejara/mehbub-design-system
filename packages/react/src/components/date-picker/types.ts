export type CalendarView = "day" | "month" | "year";

export type DatePickerSize = "sm" | "md" | "lg";

/** Inclusive range. `end` stays null while the second click is pending. */
export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export type DisabledDateMatcher = Date[] | ((date: Date) => boolean);

export type DateConstraints = {
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: DisabledDateMatcher;
};

export type DatePickerClassNames = {
  root?: string;
  label?: string;
  control?: string;
  input?: string;
  popover?: string;
  hint?: string;
  error?: string;
};
