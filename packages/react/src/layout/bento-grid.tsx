import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export type BentoItemProps = {
  children: ReactNode;
  className?: string;
  /** Columns spanned in the bento grid. */
  colSpan?: 1 | 2 | 3 | 4;
  /** Rows spanned (each row is one grid track). */
  rowSpan?: 1 | 2;
  as?: ElementType;
};

/**
 * Asymmetric tile layout. Collapses to a single column on small screens.
 * Use for dashboard overviews and feature grids.
 */
export function BentoGrid({
  children,
  className,
  columns = 3,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  columns?: 3 | 4;
  as?: ElementType;
}) {
  return (
    <Tag
      className={cx(
        "agency-bento-grid",
        `agency-bento-grid--cols-${columns}`,
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function BentoItem({
  children,
  className,
  colSpan = 1,
  rowSpan = 1,
  as: Tag = "div",
}: BentoItemProps) {
  return (
    <Tag
      className={cx(
        "agency-bento-item",
        `agency-bento-item--col-${colSpan}`,
        `agency-bento-item--row-${rowSpan}`,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
