"use client";

import React from "react";
import { InlineMessage, type InlineMessageProps } from "./inline-message.js";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<InlineMessageProps, "tone"> & {
  tone?: AlertTone;
};

const TONE_MAP = {
  info: "info",
  success: "success",
  warning: "warning",
  danger: "error",
} as const;

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert({ tone = "info", ...props }, ref) {
    return <InlineMessage ref={ref} tone={TONE_MAP[tone]} {...props} />;
  },
);
