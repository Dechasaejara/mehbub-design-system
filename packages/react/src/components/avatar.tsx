"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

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
