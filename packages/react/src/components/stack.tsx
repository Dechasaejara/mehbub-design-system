"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { layoutGap, type LayoutPrimitiveProps } from "./layout.js";

export type { LayoutPrimitiveProps };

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
