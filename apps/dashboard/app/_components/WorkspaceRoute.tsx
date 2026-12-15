import type { ReactNode } from "react";
import {
  Breadcrumb,
  EyebrowText,
  Inline,
  LeadText,
  PageTitle,
  Stack,
} from "@dechasaejara/react";
import { getDashboardCatalog } from "../../lib/catalog";
import { DashboardShell } from "./DashboardShell";
import {
  DesignStyleSelect,
  ModeToggle,
  TopbarAvatar,
  TopbarSearch,
  TopbarTokensAction,
} from "./TopbarControls";

export function WorkspaceRoute({
  title,
  eyebrow,
  description,
  actions,
  children,
  platformVersion,
  variant = "default",
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  platformVersion?: string;
  variant?: "default" | "docs";
}) {
  const catalog = getDashboardCatalog();
  const version = platformVersion ?? catalog.reactVersion;
  const isDocs = variant === "docs";

  const breadcrumbItems = isDocs
    ? [
        { label: "Workspace", href: "/" },
        { label: "Components", href: "/components" },
        { label: title },
      ]
    : [{ label: "Workspace", href: "/" }, { label: title }];

  return (
    <DashboardShell platformVersion={version}>
      <header className="topbar">
        <Inline gap="md" align="center">
          <Breadcrumb items={breadcrumbItems} />
        </Inline>
        <Inline gap="sm" align="center" className="topbar-actions">
          <TopbarSearch />
          <DesignStyleSelect />
          <ModeToggle />
          <TopbarTokensAction />
          <TopbarAvatar />
        </Inline>
      </header>
      <div
        className={
          isDocs
            ? "content-wrap content-wrap-docs route-content"
            : "content-wrap route-content"
        }
      >
        <Stack gap="lg">
          {!isDocs ? (
            <div className="route-header">
              <Stack gap="xs" className="route-header-copy">
                {eyebrow ? <EyebrowText>{eyebrow}</EyebrowText> : null}
                <PageTitle>{title}</PageTitle>
                {description ? <LeadText>{description}</LeadText> : null}
              </Stack>
              {actions ? (
                <Inline gap="sm" wrap={false}>
                  {actions}
                </Inline>
              ) : null}
            </div>
          ) : null}
          {children}
        </Stack>
      </div>
    </DashboardShell>
  );
}
