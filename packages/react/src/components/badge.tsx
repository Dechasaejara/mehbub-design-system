"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { VisuallyHidden } from "../visually-hidden.js";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";
export type BadgeVariant = "subtle" | "solid" | "outline";
export type BadgeSize = "sm" | "md";

export type BadgeProps = {
  max?: number;
  tone?: BadgeTone;
  /** Visual treatment for count/value badges. Ignored for `dot` badges. */
  variant?: BadgeVariant;
  /** Size for count/value badges. Dot badges have a fixed size. */
  size?: BadgeSize;
  /**
   * Content override for count/value badges. With `asChild`, pass the single element
   * that should receive the badge styles, e.g. `<Badge asChild value={3}><a href="/inbox">Inbox</a></Badge>`.
   */
  children?: React.ReactNode;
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
      variant = "subtle",
      size = "md",
      dot = false,
      asChild = false,
      children,
      className,
    },
    ref,
  ) {
    if (dot) {
      return (
        <span
          ref={ref}
          role="img"
          aria-label={label}
          className={cx(
            "agency-badge",
            `agency-badge--${tone}`,
            "agency-badge--dot",
            className,
          )}
          data-tone={tone}
          data-dot="true"
        >
          <span className="agency-badge-dot" aria-hidden="true" />
        </span>
      );
    }

    const visibleValue =
      typeof value === "number" && value > max ? `${max}+` : value;
    const Comp = asChild ? Slot : "span";
    const badgeClassName = cx(
      "agency-badge",
      `agency-badge--${tone}`,
      `agency-badge--${variant}`,
      `agency-badge--${size}`,
      className,
    );

    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={badgeClassName}
          data-tone={tone}
          data-variant={variant}
          data-size={size}
        >
          {children}
        </Slot>
      );
    }

    return (
      <Comp
        ref={ref}
        className={badgeClassName}
        data-tone={tone}
        data-variant={variant}
        data-size={size}
      >
        {children ?? visibleValue}
        {label && children === undefined ? (
          <VisuallyHidden>{label}</VisuallyHidden>
        ) : null}
      </Comp>
    );
  },
);
