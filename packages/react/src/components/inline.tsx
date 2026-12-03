"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { layoutGap, type LayoutPrimitiveProps } from "./layout.js";

export type InlineProps = LayoutPrimitiveProps & {
  wrap?: boolean;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between";
};

export const Inline = React.forwardRef<HTMLDivElement, InlineProps>(
  function Inline(
    {
      gap = 2,
      wrap = true,
      align,
      justify,
      asChild = false,
      className,
      style,
      ...props
    },
    ref,
  ) {
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        className={cx(
          "agency-inline",
          wrap && "agency-inline--wrap",
          align && `agency-inline--align-${align}`,
          justify && `agency-inline--justify-${justify}`,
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
