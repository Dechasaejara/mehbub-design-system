"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { VisuallyHidden } from "../visually-hidden.js";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "outline"
  | "glass"
  | "clear"
  | "tinted"
  | "destructive"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const MATERIAL_VARIANTS = new Set<ButtonVariant>([
  "glass",
  "clear",
  "tinted",
  "destructive",
]);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  iconOnly?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  asChild?: boolean;
};

function ButtonSpinner() {
  return (
    <span className="agency-button-spinner" aria-hidden="true">
      <svg
        className="agency-button-spinner-svg"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.75"
        />
        <path
          d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
          stroke="currentColor"
          strokeWidth="2.75"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      loadingText,
      iconOnly = false,
      fullWidth = false,
      leadingIcon,
      trailingIcon,
      disabled,
      type = "button",
      asChild = false,
      children,
      className,
      ...props
    },
    ref,
  ) {
    const isDisabled = Boolean(disabled || loading);
    const intl = useAgencyIntl();
    const resolvedLoadingText = loadingText ?? intl.t("common.loading");
    const Comp = asChild ? Slot : "button";
    const resolvedVariant = variant === "danger" ? "danger" : variant;
    const isMaterial = MATERIAL_VARIANTS.has(variant) || variant === "danger";

    const classNames = cx(
      "agency-button",
      `agency-button--${resolvedVariant}`,
      variant === "danger" ? "agency-button--destructive" : null,
      `agency-button--${size}`,
      isMaterial && "agency-button--material",
      loading && "agency-button--loading",
      fullWidth && "agency-button--full",
      className,
    );

    const sharedProps = {
      className: classNames,
      disabled: isDisabled,
      "data-variant": variant,
      "data-size": size,
      "data-loading": loading ? "true" : undefined,
      "data-disabled": isDisabled ? "true" : undefined,
      "data-icon-only": iconOnly ? "" : undefined,
      "aria-busy": loading || undefined,
      "aria-disabled": isDisabled || undefined,
      ...props,
    } as const;

    if (asChild) {
      // Slot requires a single element child — never pass a `null` sibling.
      return (
        <Comp ref={ref} {...sharedProps}>
          {loading ? (
            <>
              {children}
              <ButtonSpinner />
              <VisuallyHidden>{resolvedLoadingText}</VisuallyHidden>
            </>
          ) : (
            children
          )}
        </Comp>
      );
    }

    return (
      <Comp ref={ref} type={type} {...sharedProps}>
        <span className="agency-button-content">
          {leadingIcon ? (
            <span aria-hidden="true" className="agency-button-icon">
              {leadingIcon}
            </span>
          ) : null}
          {children}
          {trailingIcon ? (
            <span aria-hidden="true" className="agency-button-icon">
              {trailingIcon}
            </span>
          ) : null}
        </span>
        {loading ? (
          <>
            <ButtonSpinner />
            <VisuallyHidden>{resolvedLoadingText}</VisuallyHidden>
          </>
        ) : null}
      </Comp>
    );
  },
);
