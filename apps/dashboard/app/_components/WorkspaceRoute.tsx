import type { ReactNode } from "react";
import Link from "next/link";
import { getDashboardCatalog } from "../../lib/catalog";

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
    <div className="dashboard-shell">
      <aside className="sidebar">
        <Link
          className="brand-lockup"
          href="/"
          aria-label="Mehbub Design Platform home"
        >
          <span className="brand-mark">m</span>
          <span>
            mehbub<span className="lockup-light">/studio</span>
          </span>
        </Link>
        <p className="nav-caption">WORKSPACE</p>
        <nav aria-label="Main navigation" className="main-nav">
          <Link className="nav-item" href="/">
            <span aria-hidden="true">◫</span> Overview
          </Link>
          <Link className="nav-item" href="/#brands">
            <span aria-hidden="true">◈</span> Brand library{" "}
            <span className="nav-count">01</span>
          </Link>
          <Link className="nav-item nav-item-active" href="/components">
            <span aria-hidden="true">▦</span> Components{" "}
            <span className="nav-count">{catalog.componentCount}</span>
          </Link>
          <Link className="nav-item" href="/playground">
            <span aria-hidden="true">◇</span> Playground
          </Link>
          <Link className="nav-item" href="/#tokens">
            <span aria-hidden="true">◉</span> Design tokens
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <div className="workspace-card">
            <span className="workspace-avatar">M</span>
            <span>
              <strong>Mehbub Studio</strong>
              <small>Agency workspace</small>
            </span>
            <span aria-hidden="true">⌄</span>
          </div>
          <span className="sidebar-footnote">
            @dechasaejara/react <span>v{version}</span>
          </span>
        </div>
      </aside>
      <main className="dashboard-main">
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
      </main>
    </div>
  );
}
