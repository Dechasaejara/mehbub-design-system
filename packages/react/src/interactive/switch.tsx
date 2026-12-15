"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type SwitchSize = "sm" | "md" | "lg";

export type SwitchProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "role" | "type" | "onChange"
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize;
  label?: string;
  description?: string;
  labelPosition?: "end" | "start";
};

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    {
      checked,
      defaultChecked,
      onCheckedChange,
      size = "md",
      label,
      description,
      labelPosition = "end",
      disabled,
      className,
      id,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;
    const descId = `${switchId}-desc`;
    const [uncontrolled, setUncontrolled] = React.useState(
      defaultChecked ?? false,
    );
    const isOn = checked ?? uncontrolled;
    const toggle = () => {
      if (disabled) return;
      const next = !isOn;
      if (checked === undefined) setUncontrolled(next);
      onCheckedChange?.(next);
    };

    const ariaDescribedBy =
      [describedBy, description ? descId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div
        className={cx(
          "agency-switch-field",
          `agency-switch-field--${labelPosition}`,
          disabled && "agency-switch-field--disabled",
          className,
        )}
        data-size={size}
        data-state={isOn ? "checked" : "unchecked"}
        data-disabled={disabled ? "true" : undefined}
      >
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isOn}
          aria-describedby={ariaDescribedBy}
          disabled={disabled}
          className={cx(
            "agency-switch",
            `agency-switch--${size}`,
            isOn && "agency-switch--on",
          )}
          data-state={isOn ? "checked" : "unchecked"}
          data-size={size}
          onClick={toggle}
          {...props}
        >
          <span className="agency-switch-thumb" aria-hidden="true" />
        </button>
        {label || description ? (
          <div className="agency-switch-copy">
            {label ? (
              <label className="agency-switch-label" htmlFor={switchId}>
                {label}
              </label>
            ) : null}
            {description ? (
              <span id={descId} className="agency-switch-description">
                {description}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);
