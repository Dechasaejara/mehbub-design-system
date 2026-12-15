"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Badge,
  Button,
  CaptionText,
  Card,
  Inline,
  Sidebar,
  Stack,
  Tag,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { buildDashboardNav } from "../../lib/dashboard-nav";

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
  const router = useRouter();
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
          product: "Mehbub",
          title: "Design System",
          href: "/",
          mark: <span aria-hidden>M</span>,
        }}
        footer={
          <Stack gap="sm" className="dashboard-sidebar-foot">
            <Inline gap="xs" align="center" justify="between">
              <Inline gap="xs" align="center">
                <Badge dot tone="success" label="Latest release" />
                <Tag size="sm" tone="neutral">
                  v{version}
                </Tag>
              </Inline>
              <Tag size="sm" tone="green">
                Latest
              </Tag>
            </Inline>
            <Card variant="outlined" padding="sm">
              <Stack gap="xs">
                <CaptionText>
                  Build token-driven interfaces faster with{" "}
                  {catalog.componentCount} components.
                </CaptionText>
                <Button
                  size="sm"
                  variant="secondary"
                  fullWidth
                  onClick={() => router.push("/components/button")}
                >
                  Get Started →
                </Button>
              </Stack>
            </Card>
          </Stack>
        }
      />
      <div className="agency-studio-frame dashboard-main">{children}</div>
    </div>
  );
}
