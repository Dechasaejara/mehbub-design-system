"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";
import { DatePicker } from "./date-picker/DatePicker.js";

export type DateFieldVariant = "default" | "filled" | "subtle";
export type DateFieldSize = "sm" | "md" | "lg";
export type DateFieldMode = "date" | "datetime";

export type DateFieldClassNames = {
  root?: string;
  label?: string;
  control?: string;
  input?: string;
  hint?: string;
  error?: string;
};

export type DateFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "value" | "defaultValue"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: DateFieldVariant;
  size?: DateFieldSize;
  label?: string;
  hint?: string;
  error?: string;
  clearable?: boolean;
  classNames?: DateFieldClassNames;
  /** `datetime` uses DatePicker and emits `YYYY-MM-DDTHH:mm`. */
  mode?: DateFieldMode;
  locale?: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function parseFormValue(value: string | undefined): Date | null {
  if (!value?.trim()) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(
    value.trim(),
  );
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4] ?? 0);
  const minute = Number(match[5] ?? 0);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour > 23 || minute > 59) return null;
  const date = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

function formatFormValue(date: Date | null): string {
  if (!date || Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function localeTag(locale?: string) {
  if (!locale) return undefined;
  if (locale === "am") return "am-ET";
  if (locale === "en") return "en-GB";
  return locale;
}

const NativeDateField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  function NativeDateField(
    {
      value,
      defaultValue,
      onValueChange,
      onChange,
      variant = "default",
      size = "md",
      label,
      hint,
      error,
      clearable = false,
      id,
      className,
      classNames,
      disabled,
      mode: _mode,
      locale: _locale,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) {
    const intl = useAgencyIntl();
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, messageId].filter(Boolean).join(" ") || undefined;

    const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
    const current = value !== undefined ? value : uncontrolled;
    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === "true";

    const updateValue = (next: string) => {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
    };

    return (
      <div
        className={cx(
          "agency-field",
          "agency-date-field",
          className,
          classNames?.root,
        )}
        data-variant={variant}
        data-size={size}
        data-invalid={isInvalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
      >
        {label ? (
          <label
            className={cx("agency-label", classNames?.label)}
            htmlFor={inputId}
          >
            {label}
          </label>
        ) : null}
        <div
          className={cx(
            "agency-date-control",
            `agency-date-control--${variant}`,
            `agency-date-control--${size}`,
            isInvalid && "agency-date-control--invalid",
            disabled && "agency-date-control--disabled",
            classNames?.control,
          )}
        >
          <span className="agency-date-icon" aria-hidden="true">
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="3" width="12" height="11" rx="2" />
              <path d="M5 1.8V4M11 1.8V4M2 6.5h12" />
            </svg>
          </span>
          <input
            ref={ref}
            id={inputId}
            type="date"
            value={current}
            disabled={disabled}
            aria-invalid={error ? true : ariaInvalid}
            aria-describedby={ariaDescribedBy}
            className={cx("agency-date-input", classNames?.input)}
            onChange={(event) => {
              updateValue(event.target.value);
              onChange?.(event);
            }}
            {...props}
          />
          {clearable && current && !disabled ? (
            <button
              type="button"
              className="agency-date-clear"
              aria-label={intl.t("common.clear")}
              onClick={() => updateValue("")}
            >
              <svg
                viewBox="0 0 12 12"
                width="11"
                height="11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 3l6 6M9 3l-6 6" />
              </svg>
            </button>
          ) : null}
        </div>
        {error ? (
          <span
            id={errorId}
            role="alert"
            className={cx("agency-field-error", classNames?.error)}
          >
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className={cx("agency-muted", classNames?.hint)}>
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);

const DateTimeField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  function DateTimeField(
    {
      locale,
      name,
      id,
      value,
      defaultValue = "",
      onValueChange,
      required = false,
      disabled = false,
      min,
      max,
      placeholder,
      clearable,
      label,
      hint,
      error,
    },
    ref,
  ) {
    const isControlled = value !== undefined;
    const selected = React.useMemo(
      () => parseFormValue(isControlled ? value : defaultValue),
      [isControlled, value, defaultValue],
    );
    const minDate = React.useMemo(
      () => parseFormValue(typeof min === "string" ? min : undefined),
      [min],
    );
    const maxDate = React.useMemo(
      () => parseFormValue(typeof max === "string" ? max : undefined),
      [max],
    );

    return (
      <DatePicker
        ref={ref}
        id={id}
        name={name}
        locale={localeTag(locale)}
        label={label}
        hint={hint}
        error={error}
        value={isControlled ? selected : undefined}
        defaultValue={isControlled ? undefined : selected}
        onValueChange={
          onValueChange || isControlled
            ? (next) => onValueChange?.(formatFormValue(next))
            : undefined
        }
        showTimeSelect
        timeStep={1}
        minDate={minDate ?? undefined}
        maxDate={maxDate ?? undefined}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        clearable={clearable ?? !required}
        weekStartsOn={0}
      />
    );
  },
);

export const DateField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  function DateField(props, ref) {
    if (props.mode === "datetime") {
      return <DateTimeField {...props} ref={ref} />;
    }
    return <NativeDateField {...props} ref={ref} />;
  },
);
