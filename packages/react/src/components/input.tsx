"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  asChild?: boolean;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      label,
      hint,
      error,
      id,
      className,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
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

    const inputClassName = cx("agency-input", className);
    const inputElement = asChild ? (
      <Slot
        ref={ref}
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    ) : (
      <input
        ref={ref}
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    );

    return (
      <div className="agency-field">
        {label ? (
          <label className="agency-label" htmlFor={inputId}>
            {label}
          </label>
        ) : null}
        {inputElement}
        {error ? (
          <span id={errorId} role="alert">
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
