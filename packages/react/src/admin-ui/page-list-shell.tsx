import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

export function PageListShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("agency-admin-page-list", className)}>{children}</div>
  );
}

export function ListSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="agency-admin-list-section">
      <h2 className="agency-admin-list-section-title">{title}</h2>
      {children}
    </section>
  );
}

export function ListPagePanel({
  toolbar,
  children,
}: {
  toolbar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="agency-admin-list-panel">
      {toolbar ? (
        <div className="agency-admin-list-panel-toolbar">{toolbar}</div>
      ) : null}
      <div className="agency-admin-list-panel-body">{children}</div>
    </section>
  );
}
