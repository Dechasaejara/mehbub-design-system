import type { ReactNode } from "react";
import {
  Breadcrumb,
  EyebrowText,
  Inline,
  LeadText,
  Stack,
} from "@dechasaejara/react";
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
      ? [
          { label: "Elements", href: "/components" },
          { label: title },
        ]
      : [{ label: "Workspace", href: "/" }, { label: title }]);

  return (
    <DashboardShell platformVersion={version}>
      <div
        className={
          isDocs
            ? "content-wrap content-wrap-docs route-content"
            : "content-wrap route-content"
        }
      >
        <Stack gap="lg">
          <header className="agency-page-header route-header">
            <div className="agency-page-header-copy route-header-copy">
              {eyebrow ? <EyebrowText>{eyebrow}</EyebrowText> : null}
              <h1 className="agency-page-header-title">{title}</h1>
              {description && !isDocs ? (
                <LeadText className="agency-page-header-desc">
                  {description}
                </LeadText>
              ) : null}
            </div>
            <div className="agency-page-header-meta">
              <div className="route-breadcrumb">
                <Breadcrumb items={breadcrumbItems} />
              </div>
              {actions && !isDocs ? (
                <Inline gap="sm" wrap={false}>
                  {actions}
                </Inline>
              ) : null}
            </div>
          </header>
          {children}
        </Stack>
      </div>
    </DashboardShell>
  );
}
