"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;
export type CardTitleLevel = "h2" | "h3" | "h4" | "h5" | "h6";
export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level. Choose by document outline, not by visual size. Defaults to h3. */
  as?: CardTitleLevel;
};
export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;
export type CardFooterAlign = "start" | "end" | "between";
export type CardFooterProps = React.HTMLAttributes<HTMLDivElement> & {
  align?: CardFooterAlign;
};

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx("agency-card-header", className)}
        {...props}
      />
    );
  },
);

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle({ as = "h3", className, ...props }, ref) {
    const Heading = as;
    return (
      <Heading
        ref={ref}
        className={cx("agency-card-title", className)}
        {...props}
      />
    );
  },
);

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(function CardDescription({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cx("agency-card-description", className)}
      {...props}
    />
  );
});

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter({ align = "start", className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          "agency-card-footer",
          `agency-card-footer--${align}`,
          className,
        )}
        data-align={align}
        {...props}
      />
    );
  },
);
