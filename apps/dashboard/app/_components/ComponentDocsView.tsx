"use client";

import { useState, type ReactNode } from "react";
import {
  BentoGrid,
  BentoItem,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EyebrowText,
  Inline,
  InlineMessage,
  LeadText,
  PageTitle,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  Tooltip,
} from "@dechasaejara/react";
import { getComponentExamples } from "../../lib/component-examples";
import type { ComponentExampleSection } from "../../lib/component-examples/types";

const OVERVIEW_TAB = "overview";
const API_REFERENCE_URL =
  "https://github.com/Dechasaejara/mehbub-design-system/tree/main/packages/react/src";

export function ComponentDocsView({
  name,
  description,
  maturity,
  packageName,
  packageVersion,
  since,
  eyebrow,
}: {
  name: string;
  description: string;
  maturity?: string;
  packageName?: string;
  packageVersion?: string;
  since?: string;
  eyebrow?: string;
}) {
  const sections = getComponentExamples(name);
  const [activeTab, setActiveTab] = useState(OVERVIEW_TAB);
  const [copiedImport, setCopiedImport] = useState(false);
  const importSnippet = `import { ${name} } from "${packageName ?? "@dechasaejara/react"}";`;

  async function copyImport() {
    try {
      await navigator.clipboard.writeText(importSnippet);
      setCopiedImport(true);
      window.setTimeout(() => setCopiedImport(false), 1600);
    } catch {
      setCopiedImport(false);
    }
  }

  return (
    <Stack gap="lg">
      <Stack gap="sm">
        <EyebrowText>{eyebrow ?? "Components"}</EyebrowText>
        <Inline gap="sm" align="center">
          <PageTitle>{name} Component</PageTitle>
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
        </Inline>
        <LeadText>{description}</LeadText>
        <Inline gap="md" align="center" className="detail-meta">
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
          <Tooltip content={copiedImport ? "Copied import!" : importSnippet}>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={copyImport}
            >
              {copiedImport ? <CheckIcon /> : <CodeIcon />}
              <span>{copiedImport ? "Copied import" : "Copy import"}</span>
            </Button>
          </Tooltip>
        </Inline>
      </Stack>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        variant="underline"
        size="md"
      >
        <TabsList>
          <TabsTrigger value={OVERVIEW_TAB}>Overview</TabsTrigger>
          {sections.map((section) => (
            <TabsTrigger key={section.id} value={section.id}>
              {section.title}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={OVERVIEW_TAB}>
          <BentoGrid>
            {sections.map((section) => {
              const span = resolveColSpan(section);
              return (
                <BentoItem key={section.id} colSpan={span}>
                  <SectionCard section={section} />
                </BentoItem>
              );
            })}
          </BentoGrid>
        </TabsContent>

        {sections.map((section) => (
          <TabsContent key={section.id} value={section.id}>
            <BentoGrid>
              <BentoItem colSpan={3}>
                <SectionCard section={section} />
              </BentoItem>
            </BentoGrid>
          </TabsContent>
        ))}
      </Tabs>

      <InlineMessage tone="info">
        <Inline gap="md" align="center" className="detail-tip-row">
          <span>
            <strong>Pro Tip:</strong> Use the right variant for the right
            context — primary for main actions, secondary for alternatives.
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              window.open(API_REFERENCE_URL, "_blank", "noopener,noreferrer")
            }
          >
            View API Reference →
          </Button>
        </Inline>
      </InlineMessage>
    </Stack>
  );
}

function resolveColSpan(section: ComponentExampleSection): 1 | 2 | 3 {
  if (section.colSpan) return section.colSpan;
  if (section.examples.length >= 3) return 3;
  return 1;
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
    <Card id={section.id} variant="outlined" padding="md" className="detail-card">
      <CardHeader>
        <div className="detail-card-head-row">
          <div>
            <CardTitle>{section.title}</CardTitle>
            {section.description ? (
              <CardDescription>{section.description}</CardDescription>
            ) : null}
          </div>
          {singleExample ? (
            <Inline gap="xs">
              <Tooltip content={showCode ? "Hide code" : "Show code"}>
                <Button
                  type="button"
                  size="sm"
                  variant={showCode ? "secondary" : "ghost"}
                  aria-expanded={showCode}
                  aria-label={showCode ? "Hide code" : "Show code"}
                  onClick={() => setShowCode((v) => !v)}
                >
                  <CodeIcon />
                </Button>
              </Tooltip>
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
          {description ? <p className="detail-sub-desc">{description}</p> : null}
        </div>
        <Inline gap="xs">
          <Tooltip content={showCode ? "Hide code" : "Show code"}>
            <Button
              type="button"
              size="sm"
              variant={showCode ? "secondary" : "ghost"}
              aria-expanded={showCode}
              aria-label={showCode ? "Hide code" : "Show code"}
              onClick={() => setShowCode((v) => !v)}
            >
              <CodeIcon />
            </Button>
          </Tooltip>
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

function CodeIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 6 3 12l5 6" />
      <path d="M16 6l5 6-5 6" />
      <path d="M14 4l-4 16" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5 10 17 19 7" />
    </svg>
  );
}
