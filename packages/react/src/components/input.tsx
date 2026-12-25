"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type InputVariant = "default" | "filled" | "subtle";
export type InputSize = "sm" | "md" | "lg";

export type InputClassNames = {
  root?: string;
  label?: string;
  input?: string;
  hint?: string;
  error?: string;
};

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  variant?: InputVariant;
  size?: InputSize;
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  classNames?: InputClassNames;
  asChild?: boolean;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      variant = "default",
      size = "md",
      label,
      hint,
      error,
      optional = false,
      id,
      className,
      classNames,
      disabled,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
      "aria-disabled": ariaDisabled,
      asChild = false,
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

    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
    const isDisabled =
      Boolean(disabled) || ariaDisabled === true || ariaDisabled === "true";

    const inputClassName = cx(
      "agency-input",
      `agency-input--${variant}`,
      `agency-input--${size}`,
      className,
      classNames?.input,
    );

    const sharedProps = {
      id: inputId,
      className: inputClassName,
      disabled,
      "aria-invalid": error ? true : ariaInvalid,
      "aria-disabled": ariaDisabled,
      "aria-describedby": ariaDescribedBy,
      "data-variant": variant,
      "data-size": size,
      "data-invalid": isInvalid ? "true" : undefined,
      "data-disabled": isDisabled ? "true" : undefined,
      ...props,
    };

    const inputElement = asChild ? (
      <Slot ref={ref} {...sharedProps} />
    ) : (
      <input ref={ref} {...sharedProps} />
    );

    return (
      <div className={cx("agency-field", classNames?.root)}>
        {label ? (
          <label
            className={cx("agency-label", classNames?.label)}
            htmlFor={inputId}
          >
            {label}
            {optional ? (
              <span className="agency-label-optional">(optional)</span>
            ) : null}
          </label>
        ) : null}
        {inputElement}
        {error ? (
          <span
            id={errorId}
            className={cx("agency-field-error", classNames?.error)}
            role="alert"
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
