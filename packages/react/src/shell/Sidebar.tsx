"use client";

import React from "react";
import {
  SidebarNavMenu,
  type ShellLinkComponent,
  type ShellLinkProps,
} from "./SidebarNavMenu.js";
import { ShellToggleButton } from "./ShellToggleButton.js";
import type { ShellNavNode } from "./nav.js";

export type SidebarBrand = {
  product?: string;
  title: string;
  href?: string;
  mark?: React.ReactNode;
};

export function Sidebar({
  pathname,
  items,
  brand,
  collapsed,
  collapseLabel,
  expandLabel,
  onToggleCollapse,
  onRequestExpand,
  footer,
  footerMotto,
  linkAs: LinkComponent,
  navAriaLabel,
}: {
  pathname: string;
  items: ShellNavNode[];
  brand: SidebarBrand;
  collapsed: boolean;
  collapseLabel?: string;
  expandLabel?: string;
  onToggleCollapse: () => void;
  onRequestExpand: () => void;
  footer?: React.ReactNode;
  footerMotto?: string;
  linkAs?: ShellLinkComponent;
  navAriaLabel?: string;
}) {
  const toggleLabel = collapsed
    ? (expandLabel ?? "Expand sidebar")
    : (collapseLabel ?? "Collapse sidebar");
  const homeHref = brand.href ?? "/";
  const brandMark = brand.mark ?? (
    <span className="agency-sidebar-mark-fallback" aria-hidden>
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

  return (
    <aside
      className={`agency-sidebar ${collapsed ? "agency-sidebar-collapsed" : ""}`}
    >
      <div className="agency-sidebar-brand">
        {LinkComponent ? (
          <LinkComponent
            href={homeHref}
            className={brandLinkClass}
            aria-current={undefined}
            title={
              collapsed ? `${brand.product ?? ""} · ${brand.title}` : undefined
            }
          >
            {brandContent}
          </LinkComponent>
        ) : (
          <a
            href={homeHref}
            className={brandLinkClass}
            aria-label={brand.title}
            title={
              collapsed ? `${brand.product ?? ""} · ${brand.title}` : undefined
            }
          >
            {brandContent}
          </a>
        )}
        <ShellToggleButton
          kind={collapsed ? "expand" : "collapse"}
          label={toggleLabel}
          expanded={!collapsed}
          onClick={onToggleCollapse}
          className="agency-sidebar-rail-toggle"
        />
      </div>
      <div className="agency-sidebar-nav">
        <SidebarNavMenu
          pathname={pathname}
          items={items}
          collapsed={collapsed}
          onRequestExpand={onRequestExpand}
          linkAs={LinkComponent}
          ariaLabel={navAriaLabel}
        />
      </div>
      {footerMotto || footer ? (
        <div className="agency-sidebar-foot">
          {footer ?? <p className="agency-sidebar-foot-motto">{footerMotto}</p>}
        </div>
      ) : null}
    </aside>
  );
}

export type { ShellLinkProps, ShellLinkComponent };
