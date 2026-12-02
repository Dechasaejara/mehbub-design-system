"use client";

import { cx } from "@dechasaejara/utils";

export type ProgressIndicatorProps = {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  className?: string;
};

export function ProgressIndicator({
  value = 0,
  max = 100,
  indeterminate = false,
  label,
  className,
}: ProgressIndicatorProps) {
  if (indeterminate) {
    return (
      <div
        className={cx(
          "agency-progress",
          "agency-progress--indeterminate",
          className,
        )}
        role="progressbar"
        aria-busy="true"
        aria-valuetext={label ?? "Loading"}
        aria-label={label ?? "Loading"}
      >
        <span className="agency-progress-bar" />
      </div>
    );
  }

  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={cx("agency-progress", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={label}
    >
      <div className="agency-progress-track">
        <div
          className="agency-progress-bar"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}