"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type CheckboxSize = "sm" | "md" | "lg";

export type CheckboxClassNames = {
  root?: string;
  control?: string;
  indicator?: string;
  label?: string;
  description?: string;
  hint?: string;
  error?: string;
};

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> & {
  size?: CheckboxSize;
  indeterminate?: boolean;
  label?: string;
  description?: string;
  hint?: string;
  error?: string;
  classNames?: CheckboxClassNames;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      size = "md",
      indeterminate = false,
      label,
      description,
      hint,
      error,
      id,
      className,
      classNames,
      disabled,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const descId = `${inputId}-desc`;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, description ? descId : undefined, messageId]
        .filter(Boolean)
        .join(" ") || undefined;

    const internalRef = React.useRef<HTMLInputElement | null>(null);
    React.useImperativeHandle(
      ref,
      () => internalRef.current as HTMLInputElement,
    );

    React.useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === "true";

    return (
      <div
        className={cx("agency-checkbox-field", classNames?.root)}
        data-size={size}
        data-invalid={isInvalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
      >
        <label
          className={cx(
            "agency-checkbox",
            `agency-checkbox--${size}`,
            disabled && "agency-checkbox--disabled",
            isInvalid && "agency-checkbox--invalid",
            className,
            classNames?.control,
          )}
          htmlFor={inputId}
        >
          <input
            ref={internalRef}
            type="checkbox"
            id={inputId}
            className="agency-checkbox-input"
            disabled={disabled}
            aria-invalid={error ? true : ariaInvalid}
            aria-describedby={ariaDescribedBy}
            data-indeterminate={indeterminate ? "true" : undefined}
            {...props}
          />
          <span
            className={cx("agency-checkbox-indicator", classNames?.indicator)}
            aria-hidden="true"
          >
            <svg
              className="agency-checkbox-check"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 6.2 5 8.7 9.5 3.5" />
            </svg>
            <svg
              className="agency-checkbox-dash"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M2.5 6h7" />
            </svg>
          </span>
          {label || description ? (
            <span className="agency-checkbox-copy">
              {label ? (
                <span
                  className={cx("agency-checkbox-label", classNames?.label)}
                >
                  {label}
                </span>
              ) : null}
              {description ? (
                <span
                  id={descId}
                  className={cx(
                    "agency-checkbox-description",
                    classNames?.description,
                  )}
                >
                  {description}
                </span>
              ) : null}
            </span>
          ) : null}
        </label>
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
