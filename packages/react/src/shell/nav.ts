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
 * Mehbub sidebar map from designs/mehbub layout — MAIN, WIDGETS & MAPS, ELEMENTS.
 * Leaf routes map to Mehbub studio pages/components.
 */
export const MEHBUB_SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    id: "main",
    heading: "MAIN",
    items: [
      {
        id: "dashboards",
        label: "Dashboards",
        icon: "grid",
        defaultOpen: true,
        children: [
          { id: "sales", label: "Sales", href: "/" },
          { id: "marketing", label: "Marketing", href: "/analytics" },
        ],
      },
    ],
  },
  {
    id: "widgets-maps",
    heading: "WIDGETS & MAPS",
    items: [
      { id: "widgets", label: "Widgets", icon: "box", href: "/widgets" },
      { id: "maps", label: "Maps", icon: "layers", href: "/charts" },
      {
        id: "nested-menu",
        label: "Nested Menu",
        icon: "product",
        children: [
          { id: "nested-forms", label: "Forms", href: "/forms" },
          { id: "nested-tables", label: "Tables", href: "/tables" },
        ],
      },
    ],
  },
  {
    id: "elements",
    heading: "ELEMENTS",
    items: [
      {
        id: "elements-group",
        label: "Elements",
        icon: "palette",
        defaultOpen: true,
        children: [
          {
            id: "alerts",
            label: "Alerts",
            href: "/components/inline-message",
          },
          { id: "buttons", label: "Buttons", href: "/components/button" },
          { id: "avatars", label: "Avatars", href: "/components/avatar" },
          {
            id: "dropdowns",
            label: "Dropdowns",
            href: "/components/dropdown-menu",
          },
          { id: "list-group", label: "List Group", href: "/components/tag" },
          { id: "toasts", label: "Toasts", href: "/components/toast" },
          { id: "navs-tabs", label: "Navs & Tabs", href: "/elements/navs-tabs" },
          {
            id: "breadcrumb",
            label: "Breadcrumb",
            href: "/elements/breadcrumb",
          },
          { id: "badge", label: "Badge", href: "/components/badge" },
          { id: "cards", label: "Cards", href: "/components/card" },
          {
            id: "progress",
            label: "Progress",
            href: "/components/progress-indicator",
          },
          {
            id: "accordion",
            label: "Accordions",
            href: "/components/accordion",
          },
          { id: "tooltips", label: "Tooltips", href: "/components/tooltip" },
          {
            id: "modals",
            label: "Modals & Closes",
            href: "/elements/modals",
          },
          { id: "icons", label: "Icons", href: "/icons" },
        ],
      },
    ],
  },
  {
    id: "forms-icons",
    heading: "FORMS & ICONS",
    items: [
      {
        id: "forms",
        label: "Form Elements",
        icon: "edit",
        defaultOpen: true,
        children: [
          { id: "forms-overview", label: "Forms", href: "/forms" },
          { id: "form-select", label: "Form Select", href: "/forms/select" },
          { id: "input", label: "Inputs", href: "/components/input" },
          { id: "textarea", label: "TextArea", href: "/components/text-area" },
          { id: "select", label: "Select", href: "/components/select" },
          { id: "checkbox", label: "Checks & Radios", href: "/components/checkbox" },
          { id: "switch", label: "Switch", href: "/components/switch" },
          { id: "date-field", label: "Date Field", href: "/components/date-field" },
        ],
      },
    ],
  },
  {
    id: "charts-tables",
    heading: "CHARTS & TABLES",
    items: [
      { id: "charts", label: "Charts", icon: "chart", href: "/charts" },
      { id: "tables", label: "Tables", icon: "table", href: "/tables" },
      {
        id: "data-grid",
        label: "DataGrid",
        icon: "record",
        href: "/components/data-grid",
      },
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
