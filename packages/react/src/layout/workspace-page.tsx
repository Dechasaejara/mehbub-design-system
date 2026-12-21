import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Breadcrumb, type BreadcrumbItem } from "../components/breadcrumb.js";
import { Inline } from "../components/inline.js";
import { Stack } from "../components/stack.js";
import { EyebrowText, LeadText } from "./typography.js";

export type WorkspacePageProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  breadcrumb?: BreadcrumbItem[];
  variant?: "default" | "docs";
  children: ReactNode;
  className?: string;
};

/**
 * Shell-agnostic page chrome for product apps: header (eyebrow, title,
 * description, breadcrumb, actions) + content stack.
 */
export function WorkspacePage({
  title,
  eyebrow,
  description,
  actions,
  breadcrumb,
  variant = "default",
  children,
  className,
}: WorkspacePageProps) {
  const isDocs = variant === "docs";

  return (
    <div
      className={cx(
        "agency-workspace-page",
        isDocs && "agency-workspace-page--docs",
        className,
      )}
    >
      <Stack gap="lg" className="agency-workspace-page-stack">
        <header className="agency-page-header agency-workspace-page-header">
          <div className="agency-page-header-copy agency-workspace-page-copy">
            {eyebrow ? <EyebrowText>{eyebrow}</EyebrowText> : null}
            <h1 className="agency-page-header-title">{title}</h1>
            {description && !isDocs ? (
              <LeadText className="agency-page-header-desc">
                {description}
              </LeadText>
            ) : null}
          </div>
          <div className="agency-page-header-meta agency-workspace-page-meta">
            {breadcrumb?.length ? (
              <div className="agency-workspace-page-breadcrumb">
                <Breadcrumb items={breadcrumb} />
              </div>
            ) : null}
            {actions && !isDocs ? (
              <Inline
                gap="sm"
                wrap={false}
                className="agency-workspace-page-actions"
              >
                {actions}
              </Inline>
            ) : null}
          </div>
        </header>
        <div className="agency-workspace-page-body">{children}</div>
      </Stack>
    </div>
  );
}
