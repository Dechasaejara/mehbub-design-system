"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type SliderProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> & {
  label?: string;
  hint?: string;
};

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  function Slider(
    {
      label,
      hint,
      id,
      className,
      min = 0,
      max = 100,
      value,
      defaultValue,
      disabled,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const sliderId = id ?? generatedId;
    const hintId = `${sliderId}-hint`;

    return (
      <div className="agency-slider-field">
        {label ? (
          <label className="agency-label" htmlFor={sliderId}>
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={sliderId}
          type="range"
          className={cx("agency-slider", className)}
          min={min}
          max={max}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          aria-describedby={hint ? hintId : undefined}
          data-disabled={disabled ? "true" : undefined}
          {...props}
        />
        {hint ? (
          <span id={hintId} className="agency-muted">
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);
