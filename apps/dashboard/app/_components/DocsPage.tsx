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
  breadcrumbParent = { href: "/components", label: "Components" },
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
    <div className="docs-page">
      <header className="docs-page-header">
        <nav className="docs-breadcrumb" aria-label="Breadcrumb">
          <Link href={breadcrumbParent.href}>{breadcrumbParent.label}</Link>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </nav>
        {eyebrow ? <p className="docs-page-eyebrow">{eyebrow}</p> : null}
        <div className="docs-page-title-row">
          <h1>{title}</h1>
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
        <p className="docs-page-description">{description}</p>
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
        </div>
        {importSnippet ? (
          <pre className="docs-import-snippet">
            <code>{importSnippet}</code>
          </pre>
        ) : null}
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
