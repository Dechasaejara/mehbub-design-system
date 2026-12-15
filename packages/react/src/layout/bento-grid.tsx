import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export type BentoItemProps = {
  children: ReactNode;
  className?: string;
  /** Columns spanned in the 3-column bento grid. */
  colSpan?: 1 | 2 | 3;
  /** Rows spanned (each row is one grid track). */
  rowSpan?: 1 | 2;
  as?: ElementType;
};

/**
 * Asymmetric 3-column tile layout. Collapses to a single column on small
 * screens. Use for dashboard overviews and feature grids.
 */
export function BentoGrid({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cx("agency-bento-grid", className)}>{children}</Tag>;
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
