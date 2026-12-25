import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Stack } from "../components/stack.js";
import { CaptionText } from "./typography.js";

export function FieldGroup({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
  required,
  optional,
}: {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <Stack gap={1} className={cx("agency-field-group", className)}>
      <label htmlFor={htmlFor} className="agency-field-label">
        {label}
        {optional ? (
          <span className="agency-label-optional">(optional)</span>
        ) : required ? (
          <span className="agency-field-required" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <CaptionText id={htmlFor ? `${htmlFor}-hint` : undefined}>
          {hint}
        </CaptionText>
      ) : null}
      {error ? (
        <CaptionText className="agency-field-error" role="alert">
          {error}
        </CaptionText>
      ) : null}
    </Stack>
  );
}

export function FormGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("agency-form-grid", className)}>{children}</div>;
}

export function FormGridItem({
  children,
  span = 6,
  className,
}: {
  children: ReactNode;
  span?: 3 | 4 | 6 | 8 | 12;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "agency-form-grid-item",
        `agency-form-grid-item--span-${span}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
