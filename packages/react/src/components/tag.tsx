"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type TagTone = "neutral" | "blue" | "green" | "amber" | "red";
export type TagVariant = "subtle" | "solid" | "outline";
export type TagSize = "sm" | "md";

export type TagProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: TagTone;
  variant?: TagVariant;
  size?: TagSize;
  leading?: React.ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  asChild?: boolean;
};

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    tone = "neutral",
    variant = "subtle",
    size = "md",
    leading,
    onRemove,
    removeLabel,
    asChild = false,
    className,
    children,
    ...props
  },
  ref,
) {
  const intl = useAgencyIntl();
  const Comp = asChild ? Slot : "span";
  const resolvedRemoveLabel = removeLabel ?? intl.t("common.removeTag");

  if (asChild) {
    return (
      <Comp
        ref={ref}
        className={cx(
          "agency-tag",
          `agency-tag--${tone}`,
          `agency-tag--${variant}`,
          `agency-tag--${size}`,
          className,
        )}
        data-tone={tone}
        data-variant={variant}
        data-size={size}
        {...props}
      >
        {children}
      </Comp>
    );
  }

  return (
    <span
      ref={ref}
      className={cx(
        "agency-tag",
        `agency-tag--${tone}`,
        `agency-tag--${variant}`,
        `agency-tag--${size}`,
        onRemove && "agency-tag--removable",
        className,
      )}
      data-tone={tone}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {leading ? (
        <span className="agency-tag-leading" aria-hidden="true">
          {leading}
        </span>
      ) : null}
      <span className="agency-tag-label">{children}</span>
      {onRemove ? (
        <button
          type="button"
          className="agency-tag-remove"
          aria-label={resolvedRemoveLabel}
          onClick={onRemove}
        >
          <svg
            viewBox="0 0 12 12"
            width="10"
            height="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      ) : null}
    </span>
  );
});
