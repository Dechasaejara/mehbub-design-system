import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export function Spinner({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      className={cx(
        "agency-admin-spinner",
        size === "sm" && "agency-admin-spinner--sm",
        size === "lg" && "agency-admin-spinner--lg",
        className,
      )}
      aria-hidden
    />
  );
}

export function LoadingIndicator({
  label,
  className,
  size = "md",
  layout = "inline",
}: {
  label?: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "inline" | "centered" | "compact";
}) {
  return (
    <div
      className={cx(
        "agency-admin-loading",
        `agency-admin-loading--${layout}`,
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <Spinner size={size} />
      {label ? (
        <span className="agency-admin-loading-label">{label}</span>
      ) : null}
    </div>
  );
}
