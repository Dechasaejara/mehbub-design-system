"use client";

import React, { useState } from "react";
import { DropdownChevron } from "./DropdownChevron.js";
import { NavIcon } from "./NavIcon.js";
import {
  ancestorIds,
  collectOpenIds,
  isCurrentNavItem,
  nodeContainsPath,
  type ShellNavNode,
} from "./nav.js";

export type ShellLinkProps = {
  href: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  title?: string;
  "aria-current"?: React.AnchorHTMLAttributes<HTMLAnchorElement>["aria-current"];
};

export type ShellLinkComponent = React.ComponentType<ShellLinkProps>;

function itemClass(
  state: "idle" | "current" | "current-sub" | "section",
  nested = false,
) {
  return [
    "agency-nav-item",
    nested ? "agency-nav-item-child" : null,
    state === "current"
      ? "agency-nav-item-current"
      : state === "current-sub"
        ? "agency-nav-item-current-sub"
        : state === "section"
          ? "agency-nav-item-section"
          : "agency-nav-item-idle",
  ]
    .filter(Boolean)
    .join(" ");
}

function NavLink({
  node,
  pathname,
  nodes,
  collapsed,
  nested = false,
  onNavigate,
  linkAs: LinkComponent,
}: {
  node: ShellNavNode;
  pathname: string;
  nodes: ShellNavNode[];
  collapsed: boolean;
  nested?: boolean;
  onNavigate?: () => void;
  linkAs?: ShellLinkComponent;
}) {
  const current = isCurrentNavItem(node.href, pathname, nodes, node.id);
  const state = current ? "current" : "idle";
  const href = node.href ?? "/";
  const className = itemClass(state, nested);
  const showIcon = Boolean(node.icon) || !nested;
  const content = (
    <>
      {showIcon ? (
        <span className="agency-nav-item-icon">
          <NavIcon name={node.icon} />
        </span>
      ) : (
        <span
          className="agency-nav-item-icon agency-nav-item-icon--spacer"
          aria-hidden
        />
      )}
      <span className="agency-nav-item-label">{node.label}</span>
      {node.badge && !collapsed ? (
        <span className="agency-nav-item-badge">{node.badge}</span>
      ) : null}
    </>
  );

  if (LinkComponent) {
    return (
      <LinkComponent
        href={href}
        onClick={onNavigate}
        title={collapsed ? node.label : undefined}
        aria-current={current ? "page" : undefined}
        className={className}
      >
        {content}
      </LinkComponent>
    );
  }

  return (
    <a
      href={href}
      onClick={onNavigate}
      title={collapsed ? node.label : undefined}
      aria-current={current ? "page" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

function NavBranch({
  node,
  pathname,
  nodes,
  collapsed,
  nested = false,
  openIds,
  onToggle,
  onNavigate,
  onRequestExpand,
  linkAs,
}: {
  node: ShellNavNode;
  pathname: string;
  nodes: ShellNavNode[];
  collapsed: boolean;
  nested?: boolean;
  openIds: Set<string>;
  onToggle: (id: string, next?: boolean) => void;
  onNavigate?: () => void;
  onRequestExpand?: () => void;
  linkAs?: ShellLinkComponent;
}) {
  const children = node.children ?? [];
  if (!children.length) {
    return (
      <li>
        <NavLink
          node={node}
          pathname={pathname}
          nodes={nodes}
          collapsed={collapsed}
          nested={nested}
          onNavigate={onNavigate}
          linkAs={linkAs}
        />
      </li>
    );
  }

  const open = openIds.has(node.id);
  const inSection = nodeContainsPath(node, pathname);
  const toggleLabel = open ? `Collapse ${node.label}` : `Expand ${node.label}`;

  return (
    <li className="agency-nav-branch">
      <button
        type="button"
        aria-expanded={open}
        aria-current={inSection ? "true" : undefined}
        aria-label={collapsed ? toggleLabel : undefined}
        title={collapsed ? node.label : undefined}
        className={itemClass(inSection ? "section" : "idle", nested)}
        onClick={() => {
          if (collapsed) {
            onRequestExpand?.();
            onToggle(node.id, true);
            return;
          }
          onToggle(node.id);
        }}
      >
        <span className="agency-nav-item-icon">
          <NavIcon name={node.icon} />
        </span>
        <span className="agency-nav-item-label">{node.label}</span>
        <DropdownChevron open={open} />
      </button>
      {open && !collapsed ? (
        <div className="agency-nav-subtree">
          <ul className="agency-nav-subtree-list">
            {children.map((child) => (
              <NavBranch
                key={child.id}
                node={child}
                pathname={pathname}
                nodes={nodes}
                collapsed={false}
                nested
                openIds={openIds}
                onToggle={onToggle}
                onNavigate={onNavigate}
                onRequestExpand={onRequestExpand}
                linkAs={linkAs}
              />
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

export function SidebarNavMenu({
  pathname,
  items,
  allNodes,
  collapsed = false,
  onNavigate,
  onRequestExpand,
  linkAs,
  ariaLabel = "Main navigation",
}: {
  pathname: string;
  items: ShellNavNode[];
  /** Full nav tree across all sidebar sections for accurate active-item matching. */
  allNodes?: ShellNavNode[];
  collapsed?: boolean;
  onNavigate?: () => void;
  onRequestExpand?: () => void;
  linkAs?: ShellLinkComponent;
  ariaLabel?: string;
}) {
  const matchNodes = allNodes ?? items;
  const [openIds, setOpenIds] = useState(
    () => new Set(collectOpenIds(items, pathname)),
  );
  const [trackedPath, setTrackedPath] = useState(pathname);

  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setOpenIds((prev) => {
      const next = new Set(prev);
      for (const id of ancestorIds(items, pathname)) next.add(id);
      return next;
    });
  }

  function toggle(id: string, next?: boolean) {
    setOpenIds((prev) => {
      const copy = new Set(prev);
      const shouldOpen = next ?? !copy.has(id);
      if (shouldOpen) copy.add(id);
      else copy.delete(id);
      return copy;
    });
  }

  return (
    <nav aria-label={ariaLabel}>
      <ul className="agency-sidebar-nav-list">
        {items.map((node) => (
          <NavBranch
            key={node.id}
            node={node}
            pathname={pathname}
            nodes={matchNodes}
            collapsed={collapsed}
            openIds={openIds}
            onToggle={toggle}
            onNavigate={onNavigate}
            onRequestExpand={onRequestExpand}
            linkAs={linkAs}
          />
        ))}
      </ul>
    </nav>
  );
}
