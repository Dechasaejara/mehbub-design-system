"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type BadgeProps = {
  max?: number;
  tone?: "neutral" | "info" | "success" | "warning" | "danger";
  className?: string;
  asChild?: boolean;
} & (
  | { dot: true; label: string; value?: never }
  | { dot?: false; value: number | string; label?: string }
);

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    {
      value,
      label,
      max = 99,
      tone = "neutral",
      dot = false,
      asChild = false,
      className,
    },
    ref,
  ) {
    const visibleValue =
      typeof value === "number" && value > max ? `${max}+` : value;
    const Comp = asChild ? Slot : "span";
    return (
      <Comp
        ref={ref}
        className={cx(
          "agency-badge",
          `agency-badge--${tone}`,
          dot && "agency-badge--dot",
          className,
        )}
        aria-label={label}
      >
        {dot ? (
          <span className="agency-badge-dot" aria-hidden="true" />
        ) : (
          visibleValue
        )}
      </Comp>
    );
  },
);
