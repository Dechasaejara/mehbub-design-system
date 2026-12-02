"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";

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
