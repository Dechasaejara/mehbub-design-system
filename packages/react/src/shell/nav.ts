export type ShellNavNode = {
  id: string;
  label: string;
  icon?: string;
  href?: string;
  badge?: string;
  defaultOpen?: boolean;
  children?: ShellNavNode[];
};

export type SidebarSection = {
  id: string;
  heading?: string;
  items: ShellNavNode[];
};

/**
 * Default Mehbub sidebar hubs. Dashboard appends catalog categories with children.
 */
export const MEHBUB_SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    id: "workspace",
    heading: "WORKSPACE",
    items: [
      { id: "brands", label: "Brand library", icon: "users", href: "/" },
      {
        id: "components",
        label: "Components",
        icon: "product",
        href: "/components",
      },
      { id: "widgets", label: "Widgets", icon: "box", href: "/widgets" },
      { id: "icons", label: "Icons", icon: "palette", href: "/icons" },
    ],
  },
];

export function isNavActive(href: string | undefined, pathname: string) {
  if (!href) return false;
  const path = pathname.split("#")[0].replace(/\/+$/, "") || "/";
  const target = href.split("#")[0].replace(/\/+$/, "") || "/";
  if (target === "/") return path === "/";
  return path === target || path.startsWith(`${target}/`);
}

export function currentNavHref(pathname: string, nodes: ShellNavNode[]) {
  return currentNavNode(pathname, nodes)?.href ?? "";
}

/** Prefer exact path match (first in tree order), else longest active prefix. */
export function currentNavNode(
  pathname: string,
  nodes: ShellNavNode[],
): ShellNavNode | undefined {
  const flat = flattenNav(nodes);
  const path = pathname.split("#")[0].replace(/\/+$/, "") || "/";
  const exact = flat.find((item) => {
    if (!item.href) return false;
    const target = item.href.split("#")[0].replace(/\/+$/, "") || "/";
    return target === path;
  });
  if (exact) return exact;

  let best: ShellNavNode | undefined;
  for (const item of flat) {
    if (!item.href) continue;
    if (!isNavActive(item.href, pathname)) continue;
    if (!best || item.href.length > (best.href?.length ?? 0)) {
      best = item;
    }
  }
  return best;
}

export function isCurrentNavItem(
  href: string | undefined,
  pathname: string,
  nodes: ShellNavNode[],
  nodeId?: string,
) {
  const current = currentNavNode(pathname, nodes);
  if (!current) return false;
  if (nodeId) return current.id === nodeId;
  return Boolean(href && current.href === href);
}

export function nodeContainsPath(
  node: ShellNavNode,
  pathname: string,
): boolean {
  if (isNavActive(node.href, pathname)) return true;
  return Boolean(
    node.children?.some((child) => nodeContainsPath(child, pathname)),
  );
}

export function flattenNav(nodes: ShellNavNode[]): ShellNavNode[] {
  const items: ShellNavNode[] = [];
  for (const node of nodes) {
    if (node.href) items.push(node);
    if (node.children?.length) items.push(...flattenNav(node.children));
  }
  return items;
}

export function ancestorIds(nodes: ShellNavNode[], pathname: string): string[] {
  const ids: string[] = [];
  for (const node of nodes) {
    if (!node.children?.length) continue;
    if (nodeContainsPath(node, pathname)) {
      ids.push(node.id, ...ancestorIds(node.children, pathname));
    }
  }
  return ids;
}

export function collectOpenIds(nodes: ShellNavNode[], pathname = ""): string[] {
  const ids: string[] = [];
  for (const node of nodes) {
    if (!node.children?.length) continue;
    if (node.defaultOpen || nodeContainsPath(node, pathname)) {
      ids.push(node.id);
    }
    ids.push(...collectOpenIds(node.children, pathname));
  }
  return ids;
}
