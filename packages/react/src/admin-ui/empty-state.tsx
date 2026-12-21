import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export type AdminEmptyStateProps = {
  title: string;
  body: string;
  action?: ReactNode;
  className?: string;
};

export function AdminEmptyState({
  title,
  body,
  action,
  className,
}: AdminEmptyStateProps) {
  return (
    <div className={cx("agency-admin-empty-state", className)} role="status">
      <p className="agency-admin-empty-state-title">{title}</p>
      <p className="agency-admin-empty-state-body">{body}</p>
      {action ? (
        <div className="agency-admin-empty-state-action">{action}</div>
      ) : null}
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
