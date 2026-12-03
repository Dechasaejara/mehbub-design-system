import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export function PageCanvas({
  children,
  className,
  as: Tag = "div",
  compact = false,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  compact?: boolean;
}) {
  return (
    <Tag
      className={cx(
        "agency-page-canvas",
        compact && "agency-page-canvas--compact",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
