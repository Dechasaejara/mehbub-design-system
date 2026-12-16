"use client";

import React, { useState } from "react";
import { cx } from "@dechasaejara/utils";
import { Sidebar, type SidebarProps } from "./Sidebar.js";
import { Topbar, type TopbarProps } from "./Topbar.js";

export type AppShellProps = {
  sidebar:
    | Omit<
        SidebarProps,
        | "collapsed"
        | "onToggleCollapse"
        | "onRequestExpand"
        | "mobileOpen"
        | "onMobileClose"
      >
    | React.ReactNode;
  topbar?: Omit<TopbarProps, "onToggleSidebar" | "sidebarExpanded"> | React.ReactNode;
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
  mainClassName?: string;
  /** Rendered inside the frame after the topbar (e.g. nav progress bar). */
  frameExtra?: React.ReactNode;
};

function isSidebarConfig(
  value: AppShellProps["sidebar"],
): value is Omit<
  SidebarProps,
  | "collapsed"
  | "onToggleCollapse"
  | "onRequestExpand"
  | "mobileOpen"
  | "onMobileClose"
> {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    !React.isValidElement(value) &&
    "brand" in (value as Record<string, unknown>)
  );
}

function isTopbarConfig(
  value: AppShellProps["topbar"],
): value is Omit<TopbarProps, "onToggleSidebar" | "sidebarExpanded"> {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    !React.isValidElement(value)
  );
}

export function AppShell({
  sidebar,
  topbar,
  defaultCollapsed = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  mobileOpen: controlledMobileOpen,
  onMobileOpenChange,
  children,
  className,
  mainClassName,
  frameExtra,
}: AppShellProps) {
  const [uncontrolledCollapsed, setUncontrolledCollapsed] =
    useState(defaultCollapsed);
  const [uncontrolledMobileOpen, setUncontrolledMobileOpen] = useState(false);

  const collapsed = controlledCollapsed ?? uncontrolledCollapsed;
  const mobileOpen = controlledMobileOpen ?? uncontrolledMobileOpen;

  const setCollapsed = (next: boolean) => {
    if (controlledCollapsed === undefined) setUncontrolledCollapsed(next);
    onCollapsedChange?.(next);
  };

  const setMobileOpen = (next: boolean) => {
    if (controlledMobileOpen === undefined) setUncontrolledMobileOpen(next);
    onMobileOpenChange?.(next);
  };

  const handleSidebarToggle = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 960px)").matches
    ) {
      setMobileOpen(!mobileOpen);
    } else {
      setCollapsed(!collapsed);
    }
  };

  return (
    <div className={cx("agency-app-shell agency-studio-shell", className)}>
      {isSidebarConfig(sidebar) ? (
        <Sidebar
          {...sidebar}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          onRequestExpand={() => setCollapsed(false)}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />
      ) : (
        sidebar
      )}

      <div className="agency-app-shell-frame agency-studio-frame">
        {topbar ? (
          isTopbarConfig(topbar) ? (
            <Topbar
              {...topbar}
              onToggleSidebar={handleSidebarToggle}
              sidebarExpanded={!collapsed}
            />
          ) : (
            topbar
          )
        ) : null}

        {frameExtra}
        <main className={cx("agency-app-shell-main", mainClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
}
