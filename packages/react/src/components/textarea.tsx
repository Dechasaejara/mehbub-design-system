"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type TextAreaVariant = "default" | "filled" | "subtle";
export type TextAreaSize = "sm" | "md" | "lg";
export type TextAreaResize = "vertical" | "none" | "both";

export type TextAreaClassNames = {
  root?: string;
  label?: string;
  textarea?: string;
  hint?: string;
  error?: string;
};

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
  optional?: boolean;
  classNames?: TextAreaClassNames;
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
      classNames?.textarea,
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
      <div className={cx("agency-field", classNames?.root)}>
        {label ? (
          <label
            className={cx("agency-label", classNames?.label)}
            htmlFor={textareaId}
          >
            {label}
            {optional ? (
              <span className="agency-label-optional">(optional)</span>
            ) : null}
          </label>
        ) : null}
        {textareaElement}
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
