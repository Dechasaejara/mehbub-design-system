"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

/** Alpha experimental surface — APIs may change without notice. */
export function ExperimentalBanner({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx("agency-experimental-banner", className)}
      role="note"
      aria-label="Experimental feature"
      {...props}
    >
      {children ?? "This feature is experimental."}
    </div>
  );
}
