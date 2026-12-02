"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Sidebar,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { buildDashboardNav } from "../../lib/dashboard-nav";
import { ColorModeSwitcher } from "./ColorModeSwitcher";

const NextShellLink: ShellLinkComponent = ({
  href,
  className,
  children,
  onClick,
  title,
  "aria-current": ariaCurrent,
}: ShellLinkProps) => (
  <Link
    href={href}
    className={className}
    onClick={onClick}
    title={title}
    aria-current={ariaCurrent}
  >
    {children}
  </Link>
);

export function DashboardShell({
  children,
  platformVersion,
}: {
  children: ReactNode;
  platformVersion?: string;
}) {
  const catalog = getDashboardCatalog();
  const pathname = usePathname() ?? "/";
  const navItems = useMemo(() => buildDashboardNav(catalog), [catalog]);
  const version = platformVersion ?? catalog.reactVersion;
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("agency_sidebar_collapsed");
    if (stored === "1" || stored === "0") {
      setCollapsed(stored === "1");
      return;
    }
    setCollapsed(window.matchMedia("(max-width: 1100px)").matches);
  }, []);

  function toggleCollapsed() {
    setCollapsed((current) => {
      const next = !current;
      window.localStorage.setItem("agency_sidebar_collapsed", next ? "1" : "0");
      return next;
    });
  }

  function expandSidebar() {
    window.localStorage.setItem("agency_sidebar_collapsed", "0");
    setCollapsed(false);
  }

  return (
    <div className="dashboard-shell agency-studio-shell">
      <Sidebar
        pathname={pathname}
        items={navItems}
        collapsed={collapsed}
        onToggleCollapse={toggleCollapsed}
        onRequestExpand={expandSidebar}
        linkAs={NextShellLink}
        navAriaLabel="Studio navigation"
        brand={{
          product: "MEHBUB",
          title: "Design studio",
          href: "/",
          mark: <span aria-hidden>m</span>,
        }}
        footer={
          <div className="dashboard-sidebar-foot">
            <div className="dashboard-sidebar-workspace">
              <span className="dashboard-sidebar-workspace-avatar">M</span>
              <span>
                <strong>Mehbub Studio</strong>
                <small>Agency workspace</small>
              </span>
            </div>
            <ColorModeSwitcher compact />
            <p className="dashboard-sidebar-version">
              @dechasaejara/react <span>v{version}</span>
            </p>
          </div>
        }
      />
      <div className="agency-studio-frame dashboard-main">{children}</div>
    </div>
  );
}
