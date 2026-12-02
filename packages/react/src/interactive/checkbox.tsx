"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      hint,
      error,
      id,
      className,
      disabled,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, messageId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="agency-checkbox-field">
        <label
          className={cx(
            "agency-checkbox",
            disabled && "agency-checkbox--disabled",
            className,
          )}
          htmlFor={inputId}
        >
          <input
            ref={ref}
            type="checkbox"
            id={inputId}
            className="agency-checkbox-input"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={ariaDescribedBy}
            {...props}
          />
          <span className="agency-checkbox-indicator" aria-hidden="true" />
          {label ? (
            <span className="agency-checkbox-label">{label}</span>
          ) : null}
        </label>
        {error ? (
          <span id={errorId} role="alert" className="agency-field-error">
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className="agency-muted">
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);
