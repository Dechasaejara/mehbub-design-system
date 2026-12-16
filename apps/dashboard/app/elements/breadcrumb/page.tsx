"use client";

import { useState, type ReactNode } from "react";
import {
  Breadcrumb,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Stack,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

const BASIC = [
  { label: "Home", href: "/" },
  { label: "Library", href: "/components" },
  { label: "Data" },
];

const LONG = [
  { label: "Home", href: "/" },
  { label: "Elements", href: "/components" },
  { label: "Breadcrumb", href: "/elements/breadcrumb" },
  { label: "Style examples" },
];

/**
 * Mehbub Breadcrumb studio — Mehbub Breadcrumb primitive.
 * Reference: preview.sprukomarket.com/.../breadcrumb.html (layout only; no Spruko assets).
 */
export default function BreadcrumbPage() {
  return (
    <WorkspaceRoute
      title="Breadcrumb"
      breadcrumb={[
        { label: "Elements", href: "/components" },
        { label: "Breadcrumb" },
      ]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-breadcrumb-page">
        <BreadcrumbDemoCard
          id="basic"
          title="Basic Breadcrumb"
          description="Simple hierarchy with slash separators."
          code={`<Breadcrumb\n  items={[\n    { label: "Home", href: "/" },\n    { label: "Library", href: "/components" },\n    { label: "Data" },\n  ]}\n/>`}
        >
          <Breadcrumb items={BASIC} />
        </BreadcrumbDemoCard>

        <div className="mehbub-breadcrumb-grid">
          <BreadcrumbDemoCard
            id="arrow"
            title="Arrow Separators"
            description="Chevron-style separators for denser trails."
            code={`<Breadcrumb items={BASIC} separator="›" />`}
          >
            <Breadcrumb items={BASIC} separator="›" />
          </BreadcrumbDemoCard>

          <BreadcrumbDemoCard
            id="dot"
            title="Dot Separators"
            description="Soft dot separators for editorial layouts."
            code={`<Breadcrumb items={BASIC} separator="•" />`}
          >
            <Breadcrumb items={BASIC} separator="•" />
          </BreadcrumbDemoCard>
        </div>

        <BreadcrumbDemoCard
          id="icons"
          title="Breadcrumb With Icons"
          description="Leading home icon plus text labels."
          code={`<Breadcrumb\n  items={[\n    { label: <><HomeIcon /> Home</>, href: "/" },\n    { label: "Library", href: "/components" },\n    { label: "Data" },\n  ]}\n/>`}
        >
          <Breadcrumb
            items={[
              {
                label: (
                  <span className="mehbub-crumb-icon-label">
                    <HomeIcon /> Home
                  </span>
                ),
                href: "/",
              },
              {
                label: (
                  <span className="mehbub-crumb-icon-label">
                    <FolderIcon /> Library
                  </span>
                ),
                href: "/components",
              },
              {
                label: (
                  <span className="mehbub-crumb-icon-label">
                    <FileIcon /> Data
                  </span>
                ),
              },
            ]}
            separator="›"
          />
        </BreadcrumbDemoCard>

        <BreadcrumbDemoCard
          id="long"
          title="Embedded Path"
          description="Longer trail for nested Element studios."
          code={`<Breadcrumb items={LONG} separator="/" />`}
        >
          <Breadcrumb items={LONG} />
        </BreadcrumbDemoCard>

        <div className="mehbub-breadcrumb-grid">
          <BreadcrumbDemoCard
            id="style-soft"
            title="Soft Background"
            description="Trail on a tinted surface chip."
            code={`<div className="mehbub-crumb-chip">\n  <Breadcrumb items={BASIC} />\n</div>`}
          >
            <div className="mehbub-crumb-chip">
              <Breadcrumb items={BASIC} separator="›" />
            </div>
          </BreadcrumbDemoCard>

          <BreadcrumbDemoCard
            id="style-accent"
            title="Accent Background"
            description="High-emphasis trail on accent surface."
            code={`<div className="mehbub-crumb-chip mehbub-crumb-chip--accent">\n  <Breadcrumb items={BASIC} />\n</div>`}
          >
            <div className="mehbub-crumb-chip mehbub-crumb-chip--accent">
              <Breadcrumb items={BASIC} separator="›" />
            </div>
          </BreadcrumbDemoCard>
        </div>

        <BreadcrumbDemoCard
          id="center"
          title="Centered Breadcrumb"
          description="Centered trail for marketing-style headers."
          code={`<div className="mehbub-crumb-center">\n  <Breadcrumb items={BASIC} />\n</div>`}
        >
          <div className="mehbub-crumb-center">
            <Breadcrumb items={BASIC} separator="•" />
          </div>
        </BreadcrumbDemoCard>

        <BreadcrumbDemoCard
          id="svg-separator"
          title="Custom SVG Separator"
          description="Pass any React node as the separator."
          code={`<Breadcrumb items={BASIC} separator={<ArrowSep />} />`}
        >
          <Breadcrumb items={BASIC} separator={<ArrowSep />} />
        </BreadcrumbDemoCard>
      </Stack>
    </WorkspaceRoute>
  );
}

function BreadcrumbDemoCard({
  id,
  title,
  description,
  code,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <Card
      id={id}
      variant="outlined"
      padding="md"
      className="detail-card mehbub-element-card"
    >
      <CardHeader>
        <div className="detail-card-head-row">
          <div>
            <CardTitle className="mehbub-element-title">{title}</CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </div>
          <button
            type="button"
            className="mehbub-show-code"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Hide Code" : "Show Code"}
          </button>
        </div>
      </CardHeader>
      <div className="detail-stage mehbub-breadcrumb-stage">{children}</div>
      {showCode ? (
        <pre className="detail-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </Card>
  );
}

function ArrowSep() {
  return (
    <svg
      className="mehbub-crumb-sep-icon"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-5-6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M14 3v6h6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
