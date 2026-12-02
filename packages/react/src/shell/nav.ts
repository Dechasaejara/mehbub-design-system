export type ShellNavNode = {
  id: string;
  label: string;
  icon?: string;
  href?: string;
  defaultOpen?: boolean;
  children?: ShellNavNode[];
};

export function isNavActive(href: string | undefined, pathname: string) {
  if (!href) return false;
  const path = pathname.split("#")[0].replace(/\/+$/, "") || "/";
  const target = href.split("#")[0].replace(/\/+$/, "") || "/";
  if (target === "/") return path === "/";
  return path === target || path.startsWith(`${target}/`);
}

export function currentNavHref(pathname: string, nodes: ShellNavNode[]) {
  let best = "";
  for (const item of flattenNav(nodes)) {
    if (!item.href) continue;
    if (isNavActive(item.href, pathname) && item.href.length > best.length) {
      best = item.href;
    }
  }
  return best;
}

export function isCurrentNavItem(
  href: string | undefined,
  pathname: string,
  nodes: ShellNavNode[],
) {
  return Boolean(href && currentNavHref(pathname, nodes) === href);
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
