"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

export type InlineMessageProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "info" | "success" | "warning" | "error";
  title?: string;
  asChild?: boolean;
};

const messageIcons = {
  info: "i",
  success: "✓",
  warning: "!",
  error: "!",
} as const;

export const InlineMessage = React.forwardRef<
  HTMLDivElement,
  InlineMessageProps
>(function InlineMessage(
  { tone = "info", title, asChild = false, className, children, ...props },
  ref,
) {
  const role = tone === "error" ? "alert" : "status";
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      ref={ref}
      className={cx("agency-message", `agency-message--${tone}`, className)}
      role={role}
      aria-live={role === "status" ? "polite" : undefined}
      {...props}
    >
      <span className="agency-message-icon" aria-hidden="true">
        {messageIcons[tone]}
      </span>
      <span className="agency-message-content">
        {title ? <strong>{title}</strong> : null}
        <span>{children}</span>
      </span>
    </Comp>
  );
});
