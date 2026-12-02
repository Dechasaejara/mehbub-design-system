import type { ReactNode } from "react";
import Link from "next/link";
import { getDashboardCatalog } from "../../lib/catalog";
import { DashboardShell } from "./DashboardShell";

export function WorkspaceRoute({
  title,
  eyebrow,
  description,
  actions,
  children,
  platformVersion,
}: {
  title: string;
  eyebrow: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
  platformVersion?: string;
}) {
  const catalog = getDashboardCatalog();
  const version = platformVersion ?? catalog.reactVersion;
  return (
    <DashboardShell platformVersion={version}>
      <header className="topbar">
        <div className="breadcrumb">
          <Link href="/">Workspace</Link>
          <span aria-hidden="true">/</span>
          <strong>{title}</strong>
        </div>
        <div className="topbar-actions">
          <span className="status-dot" aria-hidden="true" />
          <span className="sync-label">Preview workspace</span>
          <span className="avatar-button">D</span>
        </div>
      </header>
      <div className="content-wrap route-content">
        <header className="route-header">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="page-subtitle">{description}</p>
          </div>
          {actions}
        </header>
        {children}
      </div>
    </DashboardShell>
  );
}