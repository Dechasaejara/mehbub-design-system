import type React from "react";

const NAMED_GAPS: Record<string, string> = {
  xs: "var(--agency-space-1, 4px)",
  sm: "var(--agency-space-2, 8px)",
  md: "var(--agency-space-3, 12px)",
  lg: "var(--agency-space-4, 16px)",
  xl: "var(--agency-space-6, 24px)",
};

export function layoutGap(gap: string | number) {
  if (typeof gap === "number" || /^\d+$/.test(gap)) {
    return `var(--agency-space-${gap}, ${Number(gap) * 4}px)`;
  }
  return NAMED_GAPS[gap] ?? gap;
}

export type LayoutPrimitiveProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: string | number;
  asChild?: boolean;
};
