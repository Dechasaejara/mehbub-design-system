"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import {
  AppLayout,
  NavigationLoadingBar,
  RouteLoadingOverlay,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { buildDashboardNavSections } from "../../lib/dashboard-nav";
import { useDashboardNavigationPending } from "./NavigationLoading";
import {
  DesignStyleSelect,
  ModeToggle,
  StudioAdjust,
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
  const navigationPending = useDashboardNavigationPending();

  return (
    <AppLayout
      className="dashboard-shell"
      mainClassName="dashboard-main dashboard-route-stage"
      pathname={pathname}
      sections={navSections}
      linkAs={NextShellLink}
      navAriaLabel="Studio navigation"
      brand={{
        product: "Mehbub",
        title: "Mehbub",
        href: "/",
        mark: <span aria-hidden>M</span>,
      }}
      topbarLeft={<TopbarSearch />}
      topbarActions={
        <div className="topbar-actions">
          <DesignStyleSelect />
          <StudioAdjust />
          <ModeToggle />
          <TopbarTokensAction />
          <TopbarAvatar />
        </div>
      }
      frameExtra={<NavigationLoadingBar active={navigationPending} />}
    >
      {children}
      <RouteLoadingOverlay active={navigationPending} label="Loading page…" />
    </AppLayout>
  );
}
