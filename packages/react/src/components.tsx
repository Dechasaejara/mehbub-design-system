"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { VisuallyHidden } from "./visually-hidden.js";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      type = "button",
      asChild = false,
      children,
      className,
      ...props
    },
    ref,
  ) {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cx(
          "agency-button",
          `agency-button--${variant}`,
          `agency-button--${size}`,
          loading && "agency-button--loading",
          className,
        )}
        type={asChild ? undefined : type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {children}
        {loading ? <VisuallyHidden>Loading</VisuallyHidden> : null}
      </Comp>
    );
  },
);

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { asChild?: boolean }
>(function Card({ asChild = false, children, className, ...props }, ref) {
  const Comp = asChild ? Slot : "section";
  return (
    <Comp ref={ref} className={cx("agency-card", className)} {...props}>
      {children}
    </Comp>
  );
});

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  asChild?: boolean;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      label,
      hint,
      error,
      id,
      className,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
      asChild = false,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, messageId].filter(Boolean).join(" ") || undefined;

    const inputClassName = cx("agency-input", className);
    const inputElement = asChild ? (
      <Slot
        ref={ref}
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    ) : (
      <input
        ref={ref}
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    );

    return (
      <div className="agency-field">
        {label ? (
          <label className="agency-label" htmlFor={inputId}>
            {label}
          </label>
        ) : null}
        {inputElement}
        {error ? (
          <span id={errorId} role="alert">
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className="agency-muted">
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);

export type AvatarProps = Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "children"
> & {
  name: string;
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
  decorative?: boolean;
  asChild?: boolean;
};

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  function Avatar(
    {
      name,
      src,
      alt,
      size = "md",
      decorative = false,
      asChild = false,
      className,
      "aria-hidden": ariaHidden,
      ...props
    },
    ref,
  ) {
    const Comp = asChild ? Slot : "span";
    return (
      <Comp
        ref={ref}
        className={cx("agency-avatar", `agency-avatar--${size}`, className)}
        aria-hidden={decorative || ariaHidden || undefined}
        {...props}
      >
        {src ? (
          <img src={src} alt={decorative ? "" : (alt ?? name)} />
        ) : decorative ? (
          initials(name)
        ) : (
          <span role="img" aria-label={name}>
            {initials(name)}
          </span>
        )}
      </Comp>
    );
  },
);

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

export type TagProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "blue" | "green" | "amber" | "red";
  asChild?: boolean;
};

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { tone = "neutral", asChild = false, className, children, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      ref={ref}
      className={cx("agency-tag", `agency-tag--${tone}`, className)}
      {...props}
    >
      {children}
    </Comp>
  );
});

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

export type LayoutPrimitiveProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: string | number;
  asChild?: boolean;
};

function layoutGap(gap: string | number) {
  return typeof gap === "number" || /^\d+$/.test(gap)
    ? `var(--agency-space-${gap}, ${Number(gap) * 4}px)`
    : gap;
}

export const Stack = React.forwardRef<HTMLDivElement, LayoutPrimitiveProps>(
  function Stack(
    { gap = 3, asChild = false, className, style, ...props },
    ref,
  ) {
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        className={cx("agency-stack", className)}
        style={
          {
            "--agency-layout-gap": layoutGap(gap),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);

export type InlineProps = LayoutPrimitiveProps & { wrap?: boolean };

export const Inline = React.forwardRef<HTMLDivElement, InlineProps>(
  function Inline(
    { gap = 2, wrap = true, asChild = false, className, style, ...props },
    ref,
  ) {
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        className={cx(
          "agency-inline",
          wrap && "agency-inline--wrap",
          className,
        )}
        style={
          {
            "--agency-layout-gap": layoutGap(gap),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);
