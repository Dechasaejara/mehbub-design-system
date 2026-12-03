import { useId, type ChangeEvent } from "react";
import { cx } from "@dechasaejara/utils";

export type DataGridSelectOption = {
  value: string;
  label: string;
};

export type DataGridSelectProps = {
  value: string;
  options: DataGridSelectOption[];
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  searchable?: boolean;
  "aria-label"?: string;
};

export function DataGridSelect({
  value,
  options,
  onValueChange,
  placeholder,
  disabled,
  className,
  "aria-label": ariaLabel,
}: DataGridSelectProps) {
  const id = useId();
  return (
    <select
      id={id}
      className={cx("agency-data-grid-select", className)}
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(event: ChangeEvent<HTMLSelectElement>) =>
        onValueChange(event.target.value)
      }
    >
      {placeholder ? (
        <option value="" disabled hidden>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option key={option.value || "__empty"} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
