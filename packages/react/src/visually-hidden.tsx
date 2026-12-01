"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type VisuallyHiddenProps = React.HTMLAttributes<HTMLSpanElement>;

export const VisuallyHidden = React.forwardRef<
  HTMLSpanElement,
  VisuallyHiddenProps
>(function VisuallyHidden({ className, ...props }, ref) {
  return (
    <span
      ref={ref}
      className={cx("agency-visually-hidden", className)}
      {...props}
    />
  );
});
