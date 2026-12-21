import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full";
export type ColStart =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "auto";
export type LayoutGridGap = "sm" | "md" | "lg";

function spanClass(prefix: string, span: ColSpan | undefined) {
  if (span == null) return undefined;
  if (span === "full") return `${prefix}full`;
  return `${prefix}span-${span}`;
}

function startClass(prefix: string, start: ColStart | undefined) {
  if (start == null) return undefined;
  if (start === "auto") return `${prefix}start-auto`;
  return `${prefix}start-${start}`;
}

export type LayoutGridProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  gap?: LayoutGridGap;
  /** Fixed 12-column track count (desktop+). */
  columns?: 12;
};

export function LayoutGrid({
  children,
  className,
  as: Tag = "div",
  gap = "md",
  columns = 12,
}: LayoutGridProps) {
  return (
    <Tag
      className={cx(
        "agency-layout-grid",
        `agency-layout-grid--gap-${gap}`,
        columns === 12 && "agency-layout-grid--cols-12",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export type GridColProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Base / mobile span (applied immediately). */
  span?: ColSpan;
  /** ≥640px */
  sm?: ColSpan;
  /** ≥768px */
  md?: ColSpan;
  /** ≥1024px */
  lg?: ColSpan;
  /** ≥1280px */
  xl?: ColSpan;
  start?: ColStart;
  smStart?: ColStart;
  mdStart?: ColStart;
  lgStart?: ColStart;
  xlStart?: ColStart;
};

export function GridCol({
  children,
  className,
  span = "full",
  sm,
  md,
  lg,
  xl,
  start,
  smStart,
  mdStart,
  lgStart,
  xlStart,
  as: Tag = "div",
}: GridColProps) {
  return (
    <Tag
      className={cx(
        "agency-grid-col",
        spanClass("agency-grid-col--", span),
        spanClass("agency-grid-col--sm-", sm),
        spanClass("agency-grid-col--md-", md),
        spanClass("agency-grid-col--lg-", lg),
        spanClass("agency-grid-col--xl-", xl),
        startClass("agency-grid-col--", start),
        startClass("agency-grid-col--sm-", smStart),
        startClass("agency-grid-col--md-", mdStart),
        startClass("agency-grid-col--lg-", lgStart),
        startClass("agency-grid-col--xl-", xlStart),
        className,
      )}
    >
      {children}
    </Tag>
  );
}
