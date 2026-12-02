"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "@dechasaejara/react";

type ButtonVariant = NonNullable<ComponentProps<typeof Button>["variant"]>;
type ButtonSize = NonNullable<ComponentProps<typeof Button>["size"]>;
type BackdropPreset = "aurora" | "mesh-light" | "midnight" | "wallpaper";

const ALL_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "ghost",
  "glass",
  "clear",
  "tinted",
  "destructive",
];

const SIZES: ButtonSize[] = ["sm", "md", "lg"];

const API_ROWS = [
  {
    prop: "variant",
    type: '"primary" | "secondary" | "tertiary" | "ghost" | "glass" | "clear" | "tinted" | "destructive"',
    defaultValue: '"primary"',
    notes:
      "Visual treatment. Material set (glass/clear/tinted/destructive) needs a rich backdrop.",
  },
  {
    prop: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    notes: "Controls min-height, padding, and type scale.",
  },
  {
    prop: "loading",
    type: "boolean",
    defaultValue: "false",
    notes:
      "Disables activation, sets aria-busy, keeps label, shows spinner + loadingText.",
  },
  {
    prop: "loadingText",
    type: "string",
    defaultValue: '"Loading"',
    notes:
      "Visually hidden status appended while loading for a stable accessible name.",
  },
  {
    prop: "leadingIcon / trailingIcon",
    type: "ReactNode",
    defaultValue: "—",
    notes: "Decorative icons; pair icon-only with aria-label.",
  },
  {
    prop: "iconOnly",
    type: "boolean",
    defaultValue: "false",
    notes: "Square hit target; require an accessible name.",
  },
  {
    prop: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    notes: "Stretch to the container width.",
  },
  {
    prop: "asChild",
    type: "boolean",
    defaultValue: "false",
    notes: "Radix Slot — render as a child element (e.g. Link).",
  },
] as const;

export function ButtonVariantMatrix({
  backdrop,
}: {
  backdrop: BackdropPreset;
}) {
  return (
    <section
      id="button-matrix"
      className="studio-section"
      aria-labelledby="button-matrix-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Coverage</p>
        <h2 id="button-matrix-heading">Variant matrix</h2>
        <p className="studio-section-lead">
          Every agency and material treatment across sizes. Prefer one primary
          action per region; reserve material variants for glass surfaces.
        </p>
      </header>

      <div
        className={`studio-stage studio-style-preview studio-backdrop--${backdrop} studio-matrix-stage`}
      >
        <div
          className="studio-matrix-table"
          role="table"
          aria-label="Button variants by size"
        >
          <div className="studio-matrix-row studio-matrix-head" role="row">
            <span role="columnheader">Variant</span>
            {SIZES.map((size) => (
              <span key={size} role="columnheader">
                {size}
              </span>
            ))}
          </div>
          {ALL_VARIANTS.map((variant) => (
            <div className="studio-matrix-row" role="row" key={variant}>
              <span className="studio-matrix-label" role="rowheader">
                {variant}
              </span>
              {SIZES.map((size) => (
                <div
                  key={`${variant}-${size}`}
                  role="cell"
                  className="studio-matrix-cell"
                >
                  <Button variant={variant} size={size}>
                    {size === "sm" ? "Go" : "Continue"}
                  </Button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ButtonStatesGallery({
  backdrop,
  sparkles,
}: {
  backdrop: BackdropPreset;
  sparkles: ReactNode;
}) {
  return (
    <section
      id="button-states"
      className="studio-section"
      aria-labelledby="button-states-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Interaction</p>
        <h2 id="button-states-heading">States</h2>
        <p className="studio-section-lead">
          Default, loading, disabled, and icon-only. Focus rings are
          keyboard-only via <code>:focus-visible</code>.
        </p>
      </header>

      <div className="studio-states-grid">
        {(
          [
            {
              id: "default",
              title: "Default",
              body: "Resting surface with primary emphasis.",
              render: <Button variant="primary">Publish</Button>,
            },
            {
              id: "loading",
              title: "Loading",
              body: "Busy state keeps the label; spinner + loadingText for AT.",
              render: (
                <Button variant="primary" loading loadingText="Publishing">
                  Publish
                </Button>
              ),
            },
            {
              id: "disabled",
              title: "Disabled",
              body: "Non-interactive; muted colors, no pointer events.",
              render: (
                <Button variant="primary" disabled>
                  Publish
                </Button>
              ),
            },
            {
              id: "icons",
              title: "With icons",
              body: "Leading or trailing icons stay decorative (aria-hidden).",
              render: (
                <Button variant="secondary" leadingIcon={sparkles}>
                  Enhance
                </Button>
              ),
            },
            {
              id: "icon-only",
              title: "Icon only",
              body: "Square target — always provide aria-label.",
              render: (
                <Button
                  variant="glass"
                  size="md"
                  iconOnly
                  aria-label="Add item"
                >
                  {sparkles}
                </Button>
              ),
            },
            {
              id: "full",
              title: "Full width",
              body: "Forms and mobile footers where the action spans the row.",
              render: (
                <div className="studio-states-full">
                  <Button variant="primary" fullWidth>
                    Continue
                  </Button>
                </div>
              ),
            },
          ] as const
        ).map((item) => (
          <article key={item.id} className="studio-state-card">
            <div
              className={`studio-state-preview studio-style-preview studio-backdrop--${
                item.id === "icon-only" ? backdrop : "mesh-light"
              }`}
            >
              {item.render}
            </div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ButtonAnatomySection() {
  return (
    <section
      id="button-anatomy"
      className="studio-section"
      aria-labelledby="button-anatomy-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Structure</p>
        <h2 id="button-anatomy-heading">Anatomy</h2>
        <p className="studio-section-lead">
          Content, optional icons, and a loading layer. Material variants add
          glass overlays without changing the public API.
        </p>
      </header>

      <div className="studio-anatomy">
        <div className="studio-anatomy-stage" aria-hidden>
          <div className="studio-anatomy-button">
            <span className="studio-anatomy-chip studio-anatomy-chip--lead">
              Leading icon
            </span>
            <span className="studio-anatomy-label">Label</span>
            <span className="studio-anatomy-chip studio-anatomy-chip--trail">
              Trailing icon
            </span>
            <span className="studio-anatomy-chip studio-anatomy-chip--spin">
              Spinner
            </span>
          </div>
        </div>
        <ol className="studio-anatomy-list">
          <li>
            <strong>Container</strong> — hit target, focus ring, radius, padding
            tokens.
          </li>
          <li>
            <strong>Content row</strong> — label + optional leading/trailing
            icons.
          </li>
          <li>
            <strong>Loading layer</strong> — spinner + visually hidden status
            text.
          </li>
          <li>
            <strong>Material shell</strong> — glass/clear/tinted/destructive
            surfaces.
          </li>
        </ol>
      </div>
    </section>
  );
}

export function ButtonGuidelinesSection() {
  return (
    <section
      id="button-guidelines"
      className="studio-section"
      aria-labelledby="button-guidelines-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Craft</p>
        <h2 id="button-guidelines-heading">Guidelines</h2>
        <p className="studio-section-lead">
          Use hierarchy so the next action is obvious. Glass materials belong on
          imagery and colorful stages — not flat app chrome.
        </p>
      </header>

      <div className="studio-guidelines-grid">
        <div className="studio-guideline studio-guideline--do">
          <h3>Do</h3>
          <ul>
            <li>One primary button per view or dialog region.</li>
            <li>Pair destructive glass with a confirming secondary/ghost.</li>
            <li>Keep labels verb-first: Publish, Save draft, Continue.</li>
            <li>Use loading on the button that started the async work.</li>
          </ul>
        </div>
        <div className="studio-guideline studio-guideline--dont">
          <h3>Don&apos;t</h3>
          <ul>
            <li>Stack multiple primary buttons in the same footer.</li>
            <li>Place glass/clear on plain white panels with no backdrop.</li>
            <li>Swap labels while loading — keep the visible verb stable.</li>
            <li>Ship icon-only controls without an accessible name.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ButtonAccessibilitySection() {
  return (
    <section
      id="button-accessibility"
      className="studio-section"
      aria-labelledby="button-a11y-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Inclusive</p>
        <h2 id="button-a11y-heading">Accessibility</h2>
        <p className="studio-section-lead">
          Built on a native <code>button</code> (or Slot). Contrast, focus, and
          busy announcements are part of the contract.
        </p>
      </header>

      <ul className="studio-a11y-list">
        <li>
          <strong>Keyboard</strong> — Enter/Space activate; focus-visible ring
          uses primary-tinted outline tokens.
        </li>
        <li>
          <strong>Loading</strong> — <code>aria-busy</code>, disabled
          activation, stable visible label + visually hidden{" "}
          <code>loadingText</code>.
        </li>
        <li>
          <strong>Disabled</strong> — <code>disabled</code> /{" "}
          <code>aria-disabled</code>; pointer-events none; muted contrast still
          readable.
        </li>
        <li>
          <strong>Icons</strong> — decorative icons are <code>aria-hidden</code>
          ; icon-only requires <code>aria-label</code>.
        </li>
        <li>
          <strong>Motion</strong> — glass tap/scale respects reduced motion via
          package CSS.
        </li>
      </ul>
    </section>
  );
}

export function ButtonApiSection() {
  return (
    <section
      id="button-api"
      className="studio-section"
      aria-labelledby="button-api-heading"
    >
      <header className="studio-section-header">
        <p className="studio-section-kicker">Reference</p>
        <h2 id="button-api-heading">API</h2>
        <p className="studio-section-lead">
          Extends native button attributes. Prefer the documented props over
          one-off className hacks when shipping product UI.
        </p>
      </header>

      <div className="studio-api-table-wrap">
        <table className="studio-api-table">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {API_ROWS.map((row) => (
              <tr key={row.prop}>
                <th scope="row">
                  <code>{row.prop}</code>
                </th>
                <td>
                  <code>{row.type}</code>
                </td>
                <td>
                  <code>{row.defaultValue}</code>
                </td>
                <td>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
