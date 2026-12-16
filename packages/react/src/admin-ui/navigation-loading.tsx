"use client";

import { cx } from "@dechasaejara/utils";
import { PageLoadingState } from "./query-state.js";

export function NavigationLoadingBar({
  active,
  className,
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "agency-nav-loading-bar",
        active && "agency-nav-loading-bar--active",
        className,
      )}
      role="progressbar"
      aria-hidden={!active}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={active ? "Loading page" : undefined}
    />
  );
}

export function RouteLoadingOverlay({
  active,
  label,
  className,
}: {
  active: boolean;
  label?: string;
  className?: string;
}) {
  if (!active) return null;

  return (
    <div
      className={cx("agency-route-loading-overlay", className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <PageLoadingState label={label} />
    </div>
  );
}
