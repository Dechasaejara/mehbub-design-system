import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full";

export function LayoutGrid({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cx("agency-layout-grid", className)}>{children}</Tag>;
}

export function GridCol({
  children,
  className,
  span = "full",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  span?: ColSpan;
  as?: ElementType;
}) {
  const spanClass =
    span === "full" ? "agency-grid-col--full" : `agency-grid-col--span-${span}`;
  return (
    <Tag className={cx("agency-grid-col", spanClass, className)}>
      {children}
    </Tag>
  );
}
