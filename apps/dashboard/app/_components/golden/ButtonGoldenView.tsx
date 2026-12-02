"use client";

import { ButtonStudio } from "../studio/ButtonStudio";
import { DocsPage } from "../DocsPage";
import type { DocsTocItem } from "../DocsToc";

const STUDIO_TOC: DocsTocItem[] = [
  { id: "button-studio", label: "Playground" },
  { id: "button-properties", label: "Design controls" },
  { id: "button-matrix", label: "Variant matrix" },
  { id: "button-states", label: "States" },
  { id: "button-anatomy", label: "Anatomy" },
  { id: "button-guidelines", label: "Guidelines" },
  { id: "button-accessibility", label: "Accessibility" },
  { id: "button-api", label: "API" },
  { id: "button-styles", label: "Custom styles" },
];

const GOLDEN_DESCRIPTION =
  "The action primitive for Mehbub products. Eight variants, three sizes, loading and icon compositions — tuned for contrast, focus, and liquid-glass surfaces. This golden page is the reference for every matured component.";

export function ButtonGoldenView({
  maturity,
  packageName,
  packageVersion,
  since,
}: {
  description?: string;
  maturity?: string;
  packageName?: string;
  packageVersion?: string;
  since?: string;
}) {
  return (
    <DocsPage
      title="Button"
      description={GOLDEN_DESCRIPTION}
      maturity={maturity}
      packageName={packageName}
      packageVersion={packageVersion}
      since={since}
      importSnippet='import { Button } from "@dechasaejara/react";'
      toc={STUDIO_TOC}
      tabLabel="Studio"
      eyebrow="Golden component · Actions"
    >
      <ButtonStudio />
    </DocsPage>
  );
}
