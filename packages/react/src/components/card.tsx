"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type CardVariant = "default" | "outlined" | "elevated" | "filled";
export type CardPadding = "none" | "sm" | "md" | "lg";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
  padding?: CardPadding;
  /** Adds hover and focus-within affordance. Use when the card wraps a link or action. */
  interactive?: boolean;
  asChild?: boolean;
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    asChild = false,
    variant = "default",
    padding = "md",
    interactive = false,
    children,
    className,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot : "section";
  return (
    <Comp
      ref={ref}
      className={cx(
        "agency-card",
        `agency-card--${variant}`,
        `agency-card--pad-${padding}`,
        interactive && "agency-card--interactive",
        className,
      )}
      data-variant={variant}
      data-padding={padding}
      data-interactive={interactive ? "true" : undefined}
      {...props}
    >
      {children}
    </Comp>
  );
});
