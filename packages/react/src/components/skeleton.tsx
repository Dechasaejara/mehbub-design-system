"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type SkeletonVariant = "text" | "rect" | "circle";

export type SkeletonProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
};

export const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  function Skeleton(
    { variant = "text", width, height, className, style, ...props },
    ref,
  ) {
    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-variant={variant}
        className={cx(
          "agency-skeleton",
          `agency-skeleton--${variant}`,
          className,
        )}
        style={{
          width,
          height,
          ...style,
        }}
        {...props}
      />
    );
  },
);
