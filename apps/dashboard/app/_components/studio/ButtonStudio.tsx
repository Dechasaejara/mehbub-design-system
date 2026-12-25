"use client";

import { useCallback, useMemo, useState } from "react";
import type { ComponentProps } from "react";
import { Button } from "@dechasaejara/react";
import {
  BUTTON_METRICS_DEFAULTS,
  metricsToCss,
  metricsToTokenSnippet,
  type ButtonStudioMetrics,
} from "../../../lib/button-studio-metrics";
import {
  ButtonStudioStyleSection,
  useButtonStudioStyleCss,
} from "./ButtonStudioStyleSection";
import { ButtonStudioMetricsPanel } from "./ButtonStudioMetricsPanel";
import {
  ButtonAccessibilitySection,
  ButtonAnatomySection,
  ButtonApiSection,
  ButtonGuidelinesSection,
  ButtonStatesGallery,
  ButtonVariantMatrix,
} from "./ButtonStudioReference";

type ButtonVariant = NonNullable<ComponentProps<typeof Button>["variant"]>;
type ButtonSize = NonNullable<ComponentProps<typeof Button>["size"]>;
type BackdropPreset = "aurora" | "mesh-light" | "midnight" | "wallpaper";
type InspectorTab = "design" | "props" | "export";

const MATERIAL_VARIANTS: ButtonVariant[] = [
  "glass",
  "clear",
  "tinted",
  "destructive",
];
const AGENCY_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "ghost",
  "danger",
];

const BACKDROPS: { id: BackdropPreset; label: string; hint: string }[] = [
  { id: "aurora", label: "Aurora", hint: "Soft product hero" },
  { id: "mesh-light", label: "Daylight", hint: "Light UI chrome" },
  { id: "midnight", label: "Midnight", hint: "Dark surfaces" },
  { id: "wallpaper", label: "Chroma", hint: "Rich media" },
];

const VARIANT_HINTS: Record<ButtonVariant, string> = {
  primary: "Main call to action in a region",
  secondary: "Supporting or alternative action",
  tertiary: "Quiet action on dense chrome",
  ghost: "Low-emphasis link-like action",
  outline: "Bordered action for secondary emphasis",
  glass: "Frosted material on colorful stages",
  clear: "Near-transparent glass control",
  tinted: "Tinted glass with brand wash",
  destructive: "Irreversible or dangerous action",
  danger: "Destructive action using the danger token",
};

export function ButtonStudio() {
  const [backdrop, setBackdrop] = useState<BackdropPreset>("aurora");
  const [variant, setVariant] = useState<ButtonVariant>("glass");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [leadingIcon, setLeadingIcon] = useState(true);
  const [trailingIcon, setTrailingIcon] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("design");
  const [copied, setCopied] = useState<"jsx" | "tokens" | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<ButtonStudioMetrics>(
    BUTTON_METRICS_DEFAULTS,
  );
  const { customCss, setCustomCss, scopedCss, resetCss } =
    useButtonStudioStyleCss();

  const metricsCss = useMemo(() => metricsToCss(metrics), [metrics]);
  const tokenSnippet = useMemo(() => metricsToTokenSnippet(metrics), [metrics]);

  const sparkles = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l1.2 4.2L17 7l-4.2 1.2L12 12l-1.2-4.2L7 7l4.2-1.2L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );

  const chevron = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const generatedCode = useMemo(() => {
    const lines = [`<Button`, `  variant="${variant}"`, `  size="${size}"`];
    if (leadingIcon) lines.push("  leadingIcon={<IconSparkles />}");
    if (trailingIcon) lines.push("  trailingIcon={<IconChevron />}");
    if (fullWidth) lines.push("  fullWidth");
    if (loading) lines.push("  loading");
    if (disabled) lines.push("  disabled");
    lines.push(`>`, `  Continue`, `</Button>`);
    return lines.join("\n");
  }, [variant, size, leadingIcon, trailingIcon, fullWidth, loading, disabled]);

  const updateMetric = useCallback(
    <K extends keyof ButtonStudioMetrics>(
      key: K,
      value: ButtonStudioMetrics[K],
    ) => {
      setMetrics((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const resetMetrics = useCallback(() => {
    setMetrics(BUTTON_METRICS_DEFAULTS);
  }, []);

  const copyText = useCallback(async (text: string, kind: "jsx" | "tokens") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard blocked */
    }
  }, []);

  const pulse = (label: string) => {
    setFeedback(label);
    window.setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div className="studio-page">
      <style dangerouslySetInnerHTML={{ __html: metricsCss }} />
      {scopedCss ? (
        <style
          data-testid="button-studio-scoped-styles"
          dangerouslySetInnerHTML={{ __html: scopedCss }}
        />
      ) : null}

      <section
        id="button-studio"
        className="studio-playground"
        aria-label="Button playground"
      >
        <div className="studio-canvas">
          <header className="studio-canvas-bar">
            <div className="studio-canvas-identity">
              <span className="studio-stage-pulse" aria-hidden />
              <div>
                <p className="studio-toolbar-label">Designer stage</p>
                <p className="studio-toolbar-summary">
                  {variant} · {size}
                  {loading ? " · loading" : ""}
                  {disabled ? " · disabled" : ""}
                </p>
              </div>
            </div>

            <div
              className="studio-backdrop-switch"
              role="group"
              aria-label="Stage backdrop"
            >
              {BACKDROPS.map(({ id, label, hint }) => (
                <button
                  key={id}
                  type="button"
                  title={hint}
                  className={
                    backdrop === id
                      ? "studio-backdrop-btn is-active"
                      : "studio-backdrop-btn"
                  }
                  aria-pressed={backdrop === id}
                  onClick={() => setBackdrop(id)}
                >
                  <span
                    className={`studio-backdrop-swatch studio-backdrop-swatch--${id}`}
                  />
                  {label}
                </button>
              ))}
            </div>

            <div className="studio-canvas-actions">
              <button
                type="button"
                className="studio-copy-btn"
                onClick={resetMetrics}
                title="Reset design sliders"
              >
                Reset metrics
              </button>
            </div>
          </header>

          <div className="studio-layout studio-layout--designer">
            <section
              className={`studio-stage studio-stage--hero studio-style-preview studio-backdrop--${backdrop}`}
              aria-label="Live preview"
            >
              <div className="studio-stage-toolbar">
                <span className="studio-stage-label">Live preview</span>
                {feedback ? (
                  <span className="studio-toast" role="status">
                    {feedback}
                  </span>
                ) : (
                  <span className="studio-stage-meta">
                    {VARIANT_HINTS[variant]}
                  </span>
                )}
              </div>

              <div className="studio-stage-focus studio-stage-focus--hero">
                <p className="studio-stage-eyebrow">Primary action</p>
                <Button
                  variant={variant}
                  size={size}
                  loading={loading}
                  disabled={disabled}
                  fullWidth={fullWidth}
                  leadingIcon={leadingIcon ? sparkles : undefined}
                  trailingIcon={trailingIcon ? chevron : undefined}
                  onClick={() => pulse(`${variant} · ${size}`)}
                >
                  Continue
                </Button>
                <div
                  className="studio-metric-chips"
                  aria-label="Active metrics"
                >
                  <span>{metrics.radius}px radius</span>
                  <span>
                    {metrics.paddingY}/{metrics.paddingX} pad
                  </span>
                  <span>{metrics.fontSize}px type</span>
                  <span>{Math.round(metrics.shadowBlur)} blur</span>
                </div>
              </div>

              <div className="studio-stage-footer studio-stage-footer--context">
                <div className="studio-context-cluster">
                  <span className="studio-context-label">In context</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => pulse("Cancel")}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => pulse("Preview")}
                  >
                    Preview
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => pulse("Save")}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </section>

            <aside
              id="button-properties"
              className="studio-inspector studio-inspector--designer"
              aria-label="Designer controls"
            >
              <div
                className="studio-inspector-tabs"
                role="tablist"
                aria-label="Inspector panels"
              >
                {(
                  [
                    ["design", "Design"],
                    ["props", "Props"],
                    ["export", "Export"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={inspectorTab === id}
                    className={
                      inspectorTab === id
                        ? "studio-inspector-tab is-active"
                        : "studio-inspector-tab"
                    }
                    onClick={() => setInspectorTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="studio-inspector-body" role="tabpanel">
                {inspectorTab === "design" ? (
                  <ButtonStudioMetricsPanel
                    metrics={metrics}
                    onChange={updateMetric}
                    onReset={resetMetrics}
                  />
                ) : null}

                {inspectorTab === "props" ? (
                  <div className="studio-props-panel">
                    <VariantPicker
                      variants={MATERIAL_VARIANTS}
                      selected={variant}
                      onSelect={setVariant}
                      legend="Material"
                    />
                    <VariantPicker
                      variants={AGENCY_VARIANTS}
                      selected={variant}
                      onSelect={setVariant}
                      legend="Agency"
                    />

                    <fieldset className="studio-fieldset">
                      <legend>Size</legend>
                      <div className="studio-segmented">
                        {(["sm", "md", "lg"] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            className={size === s ? "is-active" : undefined}
                            aria-pressed={size === s}
                            onClick={() => setSize(s)}
                          >
                            {s.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="studio-fieldset">
                      <legend>Composition</legend>
                      <div className="studio-toggles">
                        <Toggle
                          label="Leading icon"
                          checked={leadingIcon}
                          onChange={setLeadingIcon}
                        />
                        <Toggle
                          label="Trailing icon"
                          checked={trailingIcon}
                          onChange={setTrailingIcon}
                        />
                        <Toggle
                          label="Loading"
                          checked={loading}
                          onChange={setLoading}
                        />
                        <Toggle
                          label="Disabled"
                          checked={disabled}
                          onChange={setDisabled}
                        />
                        <Toggle
                          label="Full width"
                          checked={fullWidth}
                          onChange={setFullWidth}
                        />
                      </div>
                    </fieldset>
                  </div>
                ) : null}

                {inspectorTab === "export" ? (
                  <div className="studio-export-panel">
                    <div className="studio-code-block">
                      <div className="studio-code-header">
                        <span>JSX</span>
                        <button
                          type="button"
                          className="studio-copy-btn"
                          onClick={() => copyText(generatedCode, "jsx")}
                        >
                          {copied === "jsx" ? "Copied" : "Copy JSX"}
                        </button>
                      </div>
                      <pre>
                        <code>{generatedCode}</code>
                      </pre>
                    </div>
                    <div className="studio-code-block">
                      <div className="studio-code-header">
                        <span>Token CSS</span>
                        <button
                          type="button"
                          className="studio-copy-btn"
                          onClick={() => copyText(tokenSnippet, "tokens")}
                        >
                          {copied === "tokens" ? "Copied" : "Copy tokens"}
                        </button>
                      </div>
                      <pre>
                        <code>{tokenSnippet}</code>
                      </pre>
                    </div>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ButtonVariantMatrix backdrop={backdrop} />
      <ButtonStatesGallery backdrop={backdrop} sparkles={sparkles} />
      <ButtonAnatomySection />
      <ButtonGuidelinesSection />
      <ButtonAccessibilitySection />
      <ButtonApiSection />

      <ButtonStudioStyleSection
        customCss={customCss}
        onChange={setCustomCss}
        onReset={resetCss}
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}

function VariantPicker({
  variants,
  selected,
  onSelect,
  legend,
}: {
  variants: ButtonVariant[];
  selected: ButtonVariant;
  onSelect: (v: ButtonVariant) => void;
  legend: string;
}) {
  return (
    <fieldset className="studio-fieldset">
      <legend>{legend}</legend>
      <div className="studio-variant-grid">
        {variants.map((v) => (
          <button
            key={v}
            type="button"
            title={VARIANT_HINTS[v]}
            className={
              selected === v
                ? "studio-variant-btn is-active"
                : "studio-variant-btn"
            }
            aria-pressed={selected === v}
            onClick={() => onSelect(v)}
          >
            {v}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
