"use client";

import React, { useEffect } from "react";
import { cx } from "@dechasaejara/utils";
import {
  SidebarNavMenu,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "./SidebarNavMenu.js";
import { ShellToggleButton } from "./ShellToggleButton.js";
import type { ShellNavNode, SidebarSection } from "./nav.js";

export type SidebarBrand = {
  product?: string;
  title: string;
  href?: string;
  mark?: React.ReactNode;
};

export type SidebarProps = {
  pathname: string;
  /** Flat navigation tree (used when `sections` is not provided). */
  items?: ShellNavNode[];
  /** Grouped navigation sections with `--text-micro-label` headings (e.g. MAIN, ELEMENTS). */
  sections?: SidebarSection[];
  brand: SidebarBrand;
  collapsed: boolean;
  collapseLabel?: string;
  expandLabel?: string;
  /** Optional — Mehbub keeps collapse on the topbar hamburger only. */
  onToggleCollapse?: () => void;
  /** When false (default), hide the brand-row rail toggle. */
  showRailToggle?: boolean;
  onRequestExpand: () => void;
  /** Mobile slide-over drawer state. */
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  footer?: React.ReactNode;
  footerMotto?: string;
  linkAs?: ShellLinkComponent;
  navAriaLabel?: string;
  className?: string;
};

export function Sidebar({
  pathname,
  items,
  sections,
  brand,
  collapsed,
  collapseLabel,
  expandLabel,
  onToggleCollapse,
  showRailToggle = false,
  onRequestExpand,
  mobileOpen = false,
  onMobileClose,
  footer,
  footerMotto,
  linkAs: LinkComponent,
  navAriaLabel = "Sidebar navigation",
  className,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen || !onMobileClose) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onMobileClose?.();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onMobileClose]);

  const toggleLabel = collapsed
    ? (expandLabel ?? "Expand sidebar")
    : (collapseLabel ?? "Collapse sidebar");
  const homeHref = brand.href ?? "/";
  const brandMark = brand.mark ?? (
    <span className="agency-sidebar-mark-fallback" aria-hidden="true">
      {brand.title.slice(0, 1)}
    </span>
  );

  const brandLinkClass = "agency-sidebar-brand-home";
  const brandContent = (
    <>
      <span className="agency-sidebar-brand-mark">{brandMark}</span>
      <div className="agency-sidebar-brand-copy">
        {brand.product ? (
          <p className="agency-sidebar-brand-product">{brand.product}</p>
        ) : null}
        <p className="agency-sidebar-brand-title">{brand.title}</p>
      </div>
    </>
  );

  const resolvedSections: SidebarSection[] =
    sections && sections.length > 0
      ? sections
      : [{ id: "default", items: items ?? [] }];
  const allSectionNodes = resolvedSections.flatMap((section) => section.items);

  return (
    <>
      {mobileOpen ? (
        <div
          className="agency-sidebar-backdrop"
          role="presentation"
          onClick={onMobileClose}
        />
      ) : null}
      <aside
        className={cx(
          "agency-sidebar",
          collapsed && "agency-sidebar-collapsed",
          mobileOpen && "agency-sidebar-mobile-open",
          className,
        )}
        data-collapsed={collapsed ? "true" : "false"}
        data-mobile-open={mobileOpen ? "true" : "false"}
      >
        <div className="agency-sidebar-brand">
          {LinkComponent ? (
            <LinkComponent
              href={homeHref}
              className={brandLinkClass}
              aria-current={undefined}
              onClick={mobileOpen ? onMobileClose : undefined}
              title={
                collapsed
                  ? `${brand.product ?? ""} · ${brand.title}`
                  : undefined
              }
            >
              {brandContent}
            </LinkComponent>
          ) : (
            <a
              href={homeHref}
              className={brandLinkClass}
              aria-label={brand.title}
              onClick={mobileOpen ? onMobileClose : undefined}
              title={
                collapsed
                  ? `${brand.product ?? ""} · ${brand.title}`
                  : undefined
              }
            >
              {brandContent}
            </a>
          )}
          {showRailToggle && onToggleCollapse ? (
            <ShellToggleButton
              kind={collapsed ? "expand" : "collapse"}
              label={toggleLabel}
              expanded={!collapsed}
              onClick={onToggleCollapse}
              className="agency-sidebar-rail-toggle"
            />
          ) : null}
        </div>

        <div
          className="agency-sidebar-nav"
          role="navigation"
          aria-label={navAriaLabel}
        >
          {resolvedSections.map((section) => (
            <div key={section.id} className="agency-sidebar-section">
              {section.heading && !collapsed ? (
                <p className="agency-sidebar-section-label">
                  {section.heading}
                </p>
              ) : null}
              <SidebarNavMenu
                pathname={pathname}
                items={section.items}
                allNodes={allSectionNodes}
                collapsed={collapsed}
                onRequestExpand={onRequestExpand}
                onNavigate={mobileOpen ? onMobileClose : undefined}
                linkAs={LinkComponent}
                ariaLabel={section.heading ?? navAriaLabel}
              />
            </div>
          ))}
        </div>

        {footerMotto || footer ? (
          <div className="agency-sidebar-foot">
            {footer ?? (
              <p className="agency-sidebar-foot-motto">{footerMotto}</p>
            )}
          </div>
        ) : null}
      </aside>
    </>
  );
}

export type { ShellLinkProps, ShellLinkComponent, SidebarSection };
