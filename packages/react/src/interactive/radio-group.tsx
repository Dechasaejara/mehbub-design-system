"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type RadioSize = "sm" | "md" | "lg";
export type RadioGroupVariant = "default" | "card";

type RadioGroupContextValue = {
  name: string;
  value?: string;
  size: RadioSize;
  variant: RadioGroupVariant;
  disabled: boolean;
  onSelect: (value: string) => void;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null,
);

export type RadioGroupClassNames = {
  root?: string;
  legend?: string;
  options?: string;
  hint?: string;
  error?: string;
};

export type RadioGroupProps = {
  name: string;
  label?: string;
  hint?: string;
  error?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  size?: RadioSize;
  variant?: RadioGroupVariant;
  disabled?: boolean;
  className?: string;
  classNames?: RadioGroupClassNames;
  children: React.ReactNode;
};

export function RadioGroup({
  name,
  label,
  hint,
  error,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  size = "md",
  variant = "default",
  disabled = false,
  className,
  classNames,
  children,
}: RadioGroupProps) {
  const groupId = React.useId();
  const hintId = `${groupId}-hint`;
  const errorId = `${groupId}-error`;
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
  const current = value ?? uncontrolled;
  const onSelect = (next: string) => {
    if (disabled) return;
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <fieldset
      className={cx(
        "agency-radio-group",
        `agency-radio-group--${orientation}`,
        `agency-radio-group--${variant}`,
        error && "agency-radio-group--invalid",
        className,
        classNames?.root,
      )}
      disabled={disabled}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : hint ? hintId : undefined}
      data-variant={variant}
      data-size={size}
    >
      {label ? (
        <legend className={cx("agency-label", classNames?.legend)}>
          {label}
        </legend>
      ) : null}
      <RadioGroupContext.Provider
        value={{ name, value: current, size, variant, disabled, onSelect }}
      >
        <div className={cx("agency-radio-group-options", classNames?.options)}>
          {children}
        </div>
      </RadioGroupContext.Provider>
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
    </fieldset>
  );
}

export type RadioClassNames = {
  root?: string;
  indicator?: string;
  label?: string;
  description?: string;
};

export type RadioProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "value" | "size"
> & {
  value: string;
  label: string;
  description?: string;
  classNames?: RadioClassNames;
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio(
    {
      value,
      label,
      description,
      disabled,
      className,
      classNames,
      onChange,
      ...props
    },
    ref,
  ) {
    const group = React.useContext(RadioGroupContext);
    if (!group) {
      throw new Error("Radio must be used inside RadioGroup.");
    }
    const inputId = React.useId();
    const descId = `${inputId}-desc`;
    const isChecked = group.value === value;
    const isDisabled = Boolean(disabled || group.disabled);

    return (
      <label
        className={cx(
          "agency-radio",
          `agency-radio--${group.size}`,
          group.variant === "card" && "agency-radio--card",
          isChecked && "agency-radio--checked",
          isDisabled && "agency-radio--disabled",
          className,
          classNames?.root,
        )}
        htmlFor={inputId}
        data-state={isChecked ? "checked" : "unchecked"}
        data-disabled={isDisabled ? "true" : undefined}
      >
        <input
          ref={ref}
          type="radio"
          id={inputId}
          name={group.name}
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          aria-describedby={description ? descId : undefined}
          className="agency-radio-input"
          onChange={(event) => {
            group.onSelect(value);
            onChange?.(event);
          }}
          {...props}
        />
        <span
          className={cx("agency-radio-indicator", classNames?.indicator)}
          aria-hidden="true"
        >
          <span className="agency-radio-dot" />
        </span>
        <span className="agency-radio-copy">
          <span className={cx("agency-radio-label", classNames?.label)}>
            {label}
          </span>
          {description ? (
            <span
              id={descId}
              className={cx(
                "agency-radio-description",
                classNames?.description,
              )}
            >
              {description}
            </span>
          ) : null}
        </span>
      </label>
    );
  },
);
