import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Inline } from "../components/inline.js";

export function PrimaryActions({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Inline
      gap={3}
      justify="end"
      className={cx("agency-primary-actions", className)}
    >
      {children}
    </Inline>
  );
}
