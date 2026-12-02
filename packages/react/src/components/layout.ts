import type React from "react";

export function layoutGap(gap: string | number) {
  return typeof gap === "number" || /^\d+$/.test(gap)
    ? `var(--agency-space-${gap}, ${Number(gap) * 4}px)`
    : gap;
}

export type LayoutPrimitiveProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: string | number;
  asChild?: boolean;
};
