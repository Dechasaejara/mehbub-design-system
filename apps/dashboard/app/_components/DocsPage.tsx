import type { ReactNode } from "react";
import Link from "next/link";
import { Tag } from "@dechasaejara/react";
import { DocsToc, type DocsTocItem } from "./DocsToc";

export function DocsPage({
  title,
  description,
  maturity,
  packageName,
  packageVersion,
  since,
  importSnippet,
  toc,
  breadcrumbParent = { href: "/components", label: "Elements" },
  tabLabel = "Examples",
  eyebrow,
  children,
}: {
  title: string;
  description: string;
  maturity?: string;
  packageName?: string;
  packageVersion?: string;
  since?: string;
  importSnippet?: string;
  toc: DocsTocItem[];
  breadcrumbParent?: { href: string; label: string };
  tabLabel?: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <div className="docs-page mehbub-docs-page">
      <header className="docs-page-header mehbub-docs-header agency-page-header">
        <div className="agency-page-header-copy">
          {eyebrow ? <p className="docs-page-eyebrow">{eyebrow}</p> : null}
          <h1 className="agency-page-header-title">{title}</h1>
          <p className="agency-page-header-desc">{description}</p>
        </div>
        <div className="agency-page-header-meta">
          <nav
            className="docs-breadcrumb route-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href={breadcrumbParent.href}>{breadcrumbParent.label}</Link>
            <span aria-hidden="true"> / </span>
            <span>{title}</span>
          </nav>
          {maturity ? (
            <Tag
              tone={
                maturity === "stable"
                  ? "green"
                  : maturity === "beta"
                    ? "blue"
                    : "neutral"
              }
            >
              {maturity}
            </Tag>
          ) : null}
        </div>
        {(packageName || since || importSnippet) && (
          <div className="docs-page-meta">
            {packageName ? (
              <span>
                <strong>Package</strong> {packageName}
                {packageVersion ? ` · v${packageVersion}` : null}
              </span>
            ) : null}
            {since ? (
              <span>
                <strong>Since</strong> {since}
              </span>
            ) : null}
            {importSnippet ? (
              <pre className="docs-import-snippet">
                <code>{importSnippet}</code>
              </pre>
            ) : null}
          </div>
        )}
        <div className="docs-tabs" role="tablist" aria-label="Documentation">
          <span className="docs-tab docs-tab-active" role="tab" aria-selected>
            {tabLabel}
          </span>
        </div>
      </header>

      <div className="docs-layout">
        <div className="docs-main">{children}</div>
        <aside className="docs-aside">
          <DocsToc items={toc} />
        </aside>
      </div>
    </div>
  );
}
