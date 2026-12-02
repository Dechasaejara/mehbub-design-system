import type { ReactNode } from "react";
import Link from "next/link";
import { getDashboardCatalog } from "../../lib/catalog";
import { DashboardShell } from "./DashboardShell";
import { ColorModeSwitcher } from "./ColorModeSwitcher";

export function WorkspaceRoute({
  title,
  eyebrow,
  description,
  actions,
  children,
  platformVersion,
  variant = "default",
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  platformVersion?: string;
  variant?: "default" | "docs";
}) {
  const catalog = getDashboardCatalog();
  const version = platformVersion ?? catalog.reactVersion;
  const isDocs = variant === "docs";

  return (
    <DashboardShell platformVersion={version}>
      <header className="topbar">
        <div className="breadcrumb">
          <Link href="/">Workspace</Link>
          <span aria-hidden="true">/</span>
          {isDocs ? (
            <>
              <Link href="/components">Components</Link>
              <span aria-hidden="true">/</span>
              <strong>{title}</strong>
            </>
          ) : (
            <strong>{title}</strong>
          )}
        </div>
        <div className="topbar-actions">
          <ColorModeSwitcher compact />
          <span className="status-dot" aria-hidden="true" />
          <span className="sync-label">Preview workspace</span>
          <span className="avatar-button">D</span>
        </div>
      </header>
      <div
        className={
          isDocs
            ? "content-wrap content-wrap-docs route-content"
            : "content-wrap route-content"
        }
      >
        {!isDocs ? (
          <header className="route-header">
            <div>
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              <h1>{title}</h1>
              {description ? (
                <p className="page-subtitle">{description}</p>
              ) : null}
            </div>
            {actions}
          </header>
        ) : null}
        {children}
      </div>
    </DashboardShell>
  );
}
