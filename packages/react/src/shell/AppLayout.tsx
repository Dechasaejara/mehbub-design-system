"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { AppShell } from "./AppShell.js";
import type { SidebarBrand, SidebarProps } from "./Sidebar.js";
import type { ShellLinkComponent } from "./SidebarNavMenu.js";
import type { SidebarSection, ShellNavNode } from "./nav.js";

export type AppLayoutProps = {
  brand: SidebarBrand;
  pathname: string;
  sections?: SidebarSection[];
  items?: ShellNavNode[];
  linkAs?: ShellLinkComponent;
  navAriaLabel?: string;
  topbarLeft?: ReactNode;
  topbarActions?: ReactNode;
  sidebarToggleLabel?: string;
  children: ReactNode;
  className?: string;
  mainClassName?: string;
  /** Persist sidebar collapse in localStorage when set. */
  collapseStorageKey?: string;
  defaultCollapsed?: boolean;
  footer?: ReactNode;
  /** Frame chrome after topbar (progress bars, overlays host). */
  frameExtra?: ReactNode;
};

/**
 * Product app chrome: Sidebar + Topbar + main, composed on AppShell.
 * Pass page content (e.g. WorkspacePage) as children. Theme/mode controls
 * belong in `topbarActions`.
 */
export function AppLayout({
  brand,
  pathname,
  sections,
  items,
  linkAs,
  navAriaLabel = "Application navigation",
  topbarLeft,
  topbarActions,
  sidebarToggleLabel = "Toggle sidebar navigation",
  children,
  className,
  mainClassName,
  collapseStorageKey = "agency_sidebar_collapsed",
  defaultCollapsed = false,
  footer,
  frameExtra,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    if (!collapseStorageKey) return;
    const stored = window.localStorage.getItem(collapseStorageKey);
    if (stored === "1" || stored === "0") {
      setCollapsed(stored === "1");
      return;
    }
    setCollapsed(window.matchMedia("(max-width: 1100px)").matches);
  }, [collapseStorageKey]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function persistCollapsed(next: boolean) {
    setCollapsed(next);
    if (collapseStorageKey) {
      window.localStorage.setItem(collapseStorageKey, next ? "1" : "0");
    }
  }

  const sidebar: Omit<
    SidebarProps,
    | "collapsed"
    | "onToggleCollapse"
    | "onRequestExpand"
    | "mobileOpen"
    | "onMobileClose"
  > = {
    brand,
    pathname,
    sections,
    items,
    linkAs,
    navAriaLabel,
    footer,
  };

  return (
    <AppShell
      className={cx("agency-app-layout", className)}
      mainClassName={cx("agency-app-layout-main", mainClassName)}
      collapsed={hydrated ? collapsed : defaultCollapsed}
      onCollapsedChange={persistCollapsed}
      mobileOpen={mobileOpen}
      onMobileOpenChange={setMobileOpen}
      sidebar={sidebar}
      topbar={{
        left: topbarLeft,
        actions: topbarActions,
        sidebarToggleLabel,
      }}
      frameExtra={frameExtra}
    >
      {children}
    </AppShell>
  );
}
