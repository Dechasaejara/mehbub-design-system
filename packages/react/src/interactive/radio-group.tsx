"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

type RadioGroupContextValue = {
  name: string;
  value?: string;
  onSelect: (value: string) => void;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null,
);

export type RadioGroupProps = {
  name: string;
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  className?: string;
  children: React.ReactNode;
};

export function RadioGroup({
  name,
  label,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  className,
  children,
}: RadioGroupProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
  const current = value ?? uncontrolled;
  const onSelect = (next: string) => {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <fieldset
      className={cx(
        "agency-radio-group",
        `agency-radio-group--${orientation}`,
        className,
      )}
    >
      {label ? <legend className="agency-label">{label}</legend> : null}
      <RadioGroupContext.Provider value={{ name, value: current, onSelect }}>
        <div className="agency-radio-group-options">{children}</div>
      </RadioGroupContext.Provider>
    </fieldset>
  );
}

export type RadioProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "value"
> & {
  value: string;
  label: string;
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio(
    { value, label, disabled, className, onChange, ...props },
    ref,
  ) {
    const group = React.useContext(RadioGroupContext);
    if (!group) {
      throw new Error("Radio must be used inside RadioGroup.");
    }
    const inputId = React.useId();
    return (
      <label
        className={cx(
          "agency-radio",
          disabled && "agency-radio--disabled",
          className,
        )}
        htmlFor={inputId}
      >
        <input
          ref={ref}
          type="radio"
          id={inputId}
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={disabled}
          className="agency-radio-input"
          onChange={(event) => {
            group.onSelect(value);
            onChange?.(event);
          }}
          {...props}
        />
        <span className="agency-radio-indicator" aria-hidden="true" />
        <span className="agency-radio-label">{label}</span>
      </label>
    );
  },
);
