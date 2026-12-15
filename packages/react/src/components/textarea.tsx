"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type TextAreaVariant = "default" | "filled" | "subtle";
export type TextAreaSize = "sm" | "md" | "lg";
export type TextAreaResize = "vertical" | "none" | "both";

export type TextAreaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
> & {
  variant?: TextAreaVariant;
  size?: TextAreaSize;
  resize?: TextAreaResize;
  label?: string;
  hint?: string;
  error?: string;
  asChild?: boolean;
};

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      variant = "default",
      size = "md",
      resize = "vertical",
      rows = 4,
      label,
      hint,
      error,
      id,
      className,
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
    const textareaId = id ?? generatedId;
    const hintId = `${textareaId}-hint`;
    const errorId = `${textareaId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, messageId].filter(Boolean).join(" ") || undefined;

    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
    const isDisabled =
      Boolean(disabled) || ariaDisabled === true || ariaDisabled === "true";

    const textareaClassName = cx(
      "agency-textarea",
      `agency-textarea--${variant}`,
      `agency-textarea--${size}`,
      `agency-textarea--resize-${resize}`,
      className,
    );

    const sharedProps = {
      id: textareaId,
      className: textareaClassName,
      rows,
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

    const textareaElement = asChild ? (
      <Slot ref={ref} {...sharedProps} />
    ) : (
      <textarea ref={ref} {...sharedProps} />
    );

    return (
      <div className="agency-field">
        {label ? (
          <label className="agency-label" htmlFor={textareaId}>
            {label}
          </label>
        ) : null}
        {textareaElement}
        {error ? (
          <span id={errorId} className="agency-field-error" role="alert">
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
