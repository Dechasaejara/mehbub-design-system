"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Sidebar,
  Topbar,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { buildDashboardNavSections } from "../../lib/dashboard-nav";
import {
  DesignStyleSelect,
  ModeToggle,
  TopbarAvatar,
  TopbarSearch,
  TopbarTokensAction,
} from "./TopbarControls";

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
}: {
  children: ReactNode;
  platformVersion?: string;
}) {
  const catalog = getDashboardCatalog();
  const pathname = usePathname() ?? "/";
  const navSections = useMemo(
    () => buildDashboardNavSections(catalog),
    [catalog],
  );
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

  function handleTopbarSidebarToggle() {
    if (window.matchMedia("(max-width: 960px)").matches) {
      setMobileOpen((open) => !open);
      return;
    }
    toggleCollapsed();
  }

  function expandSidebar() {
    window.localStorage.setItem("agency_sidebar_collapsed", "0");
    setCollapsed(false);
  }

  return (
    <div className="dashboard-shell agency-studio-shell">
      <Sidebar
        pathname={pathname}
        sections={navSections}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onToggleCollapse={toggleCollapsed}
        onRequestExpand={expandSidebar}
        linkAs={NextShellLink}
        navAriaLabel="Studio navigation"
        brand={{
          product: "Mehbub",
          title: "Mehbub",
          href: "/",
          mark: <span aria-hidden>M</span>,
        }}
      />
      <div className="agency-studio-frame dashboard-main">
        <Topbar
          onToggleSidebar={handleTopbarSidebarToggle}
          sidebarExpanded={!collapsed}
          sidebarToggleLabel="Toggle sidebar navigation"
          left={<TopbarSearch />}
          actions={
            <div className="topbar-actions">
              <DesignStyleSelect />
              <ModeToggle />
              <TopbarTokensAction />
              <TopbarAvatar />
            </div>
          }
        />
        {children}
      </div>
    </div>
  );
}
