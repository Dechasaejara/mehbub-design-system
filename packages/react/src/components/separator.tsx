"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type SeparatorProps = React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
};

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { orientation = "horizontal", decorative = true, className, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role={decorative ? "none" : "separator"}
        aria-orientation={decorative ? undefined : orientation}
        data-orientation={orientation}
        className={cx(
          "agency-separator",
          `agency-separator--${orientation}`,
          className,
        )}
        {...props}
      />
    );
  },
);
