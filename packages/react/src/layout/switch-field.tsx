"use client";

import { Switch, type SwitchProps } from "../interactive/switch.js";
import { cx } from "@dechasaejara/utils";

export type SwitchFieldProps = Omit<SwitchProps, "label"> & {
  label: string;
  description?: string;
};

export function SwitchField({
  label,
  description,
  className,
  ...switchProps
}: SwitchFieldProps) {
  return (
    <div className={cx("agency-switch-field-row", className)}>
      <div className="agency-switch-field-copy">
        <span className="agency-switch-field-label">{label}</span>
        {description ? (
          <span className="agency-switch-field-description">{description}</span>
        ) : null}
      </div>
      <Switch {...switchProps} aria-label={label} />
    </div>
  );
}
