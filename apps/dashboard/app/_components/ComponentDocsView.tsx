"use client";

import { useState, type ReactNode } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Inline,
  Stack,
  Tooltip,
} from "@dechasaejara/react";
import { getComponentExamples } from "../../lib/component-examples";
import type { ComponentExampleSection } from "../../lib/component-examples/types";

/**
 * Mehbub Elements-style component page: stacked example cards with Show Code.
 * Page title + Elements breadcrumb live in WorkspaceRoute.
 */
export function ComponentDocsView({
  name,
}: {
  name: string;
  description?: string;
  maturity?: string;
  packageName?: string;
  packageVersion?: string;
  since?: string;
  eyebrow?: string;
}) {
  const sections = getComponentExamples(name);

  return (
    <Stack gap="lg" className="mehbub-elements">
      {sections.map((section) => (
        <SectionCard key={section.id} section={section} />
      ))}
    </Stack>
  );
}

function SectionCard({ section }: { section: ComponentExampleSection }) {
  const single = section.examples.length === 1;
  const singleExample = single ? section.examples[0] : null;
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Card
      id={section.id}
      variant="outlined"
      padding="md"
      className="detail-card mehbub-element-card"
    >
      <CardHeader>
        <div className="detail-card-head-row">
          <div>
            <CardTitle className="mehbub-element-title">
              {section.title}
            </CardTitle>
            {section.description ? (
              <CardDescription>{section.description}</CardDescription>
            ) : null}
          </div>
          {singleExample ? (
            <Inline gap="xs" align="center">
              <button
                type="button"
                className="mehbub-show-code"
                aria-expanded={showCode}
                onClick={() => setShowCode((v) => !v)}
              >
                {showCode ? "Hide Code" : "Show Code"}
              </button>
              <Tooltip content={copied ? "Copied!" : "Copy code"}>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label="Copy code"
                  onClick={() => copyCode(singleExample.code)}
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </Button>
              </Tooltip>
            </Inline>
          ) : null}
        </div>
      </CardHeader>

      {singleExample ? (
        <Stack gap="sm">
          <div className="detail-stage">{singleExample.render}</div>
          {showCode ? (
            <pre className="detail-example-code">
              <code>{singleExample.code}</code>
            </pre>
          ) : null}
        </Stack>
      ) : (
        <Stack gap="md">
          {section.examples.map((example) => (
            <MultiExampleRow
              key={example.id}
              title={example.title}
              description={example.description}
              code={example.code}
            >
              {example.render}
            </MultiExampleRow>
          ))}
        </Stack>
      )}
    </Card>
  );
}

function MultiExampleRow({
  title,
  description,
  code,
  children,
}: {
  title?: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Stack gap="xs" className="detail-subexample">
      <div className="detail-card-head-row">
        <div>
          {title ? <strong className="detail-sub-title">{title}</strong> : null}
          {description ? (
            <p className="detail-sub-desc">{description}</p>
          ) : null}
        </div>
        <Inline gap="xs" align="center">
          <button
            type="button"
            className="mehbub-show-code"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Hide Code" : "Show Code"}
          </button>
          <Tooltip content={copied ? "Copied!" : "Copy code"}>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-label="Copy code"
              onClick={copyCode}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </Button>
          </Tooltip>
        </Inline>
      </div>
      <div className="detail-stage">{children}</div>
      {showCode ? (
        <pre className="detail-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </Stack>
  );
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="9"
        y="9"
        width="13"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
