import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export function AdminEmptyState({
  title,
  body,
  className,
}: {
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <div className={cx("agency-admin-empty-state", className)} role="status">
      <p className="agency-admin-empty-state-title">{title}</p>
      <p className="agency-admin-empty-state-body">{body}</p>
    </div>
  );
}

export function PageEmptyState({
  children,
  className,
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <div className={cx("agency-admin-page-empty", className)} role="status">
      {icon ? (
        <span className="agency-admin-page-empty-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <div className="agency-admin-page-empty-copy">{children}</div>
    </div>
  );
}
