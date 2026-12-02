"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type SwitchProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "role" | "type" | "onChange"
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
};

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    {
      checked,
      defaultChecked,
      onCheckedChange,
      label,
      disabled,
      className,
      id,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;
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

    return (
      <div className={cx("agency-switch-field", className)}>
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isOn}
          disabled={disabled}
          className={cx("agency-switch", isOn && "agency-switch--on")}
          onClick={toggle}
          {...props}
        >
          <span className="agency-switch-thumb" aria-hidden="true" />
        </button>
        {label ? (
          <label className="agency-switch-label" htmlFor={switchId}>
            {label}
          </label>
        ) : null}
      </div>
    );
  },
);
