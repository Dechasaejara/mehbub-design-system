import type { ReactNode } from "react";
import { WorkspacePage } from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { DashboardShell } from "./DashboardShell";

export function WorkspaceRoute({
  title,
  eyebrow,
  description,
  actions,
  children,
  platformVersion,
  variant = "default",
  breadcrumb,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  platformVersion?: string;
  variant?: "default" | "docs";
  breadcrumb?: { label: string; href?: string }[];
}) {
  const catalog = getDashboardCatalog();
  const version = platformVersion ?? catalog.reactVersion;
  const isDocs = variant === "docs";

  const breadcrumbItems =
    breadcrumb ??
    (isDocs
      ? [{ label: "Elements", href: "/components" }, { label: title }]
      : [{ label: "Workspace", href: "/" }, { label: title }]);

  return (
    <DashboardShell platformVersion={version}>
      <WorkspacePage
        title={title}
        eyebrow={eyebrow}
        description={description}
        actions={actions}
        breadcrumb={breadcrumbItems}
        variant={variant}
        className={isDocs ? "route-content content-wrap-docs" : "route-content"}
      >
        {children}
      </WorkspacePage>
    </DashboardShell>
  );
}
