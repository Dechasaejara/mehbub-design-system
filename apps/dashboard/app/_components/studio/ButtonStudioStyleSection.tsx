"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BUTTON_STUDIO_DEFAULT_CSS,
  scopeStudioCss,
} from "../../../lib/studio-scope-css";

const STORAGE_KEY = "mehbub-button-studio-custom-css";

export function useButtonStudioStyleCss() {
  const [customCss, setCustomCss] = useState(BUTTON_STUDIO_DEFAULT_CSS);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved != null && saved.trim() !== "") setCustomCss(saved);
    } catch {
      /* storage blocked */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, customCss);
    } catch {
      /* storage blocked */
    }
  }, [customCss]);

  const scopedCss = useMemo(() => scopeStudioCss(customCss), [customCss]);

  const resetCss = useCallback(() => {
    setCustomCss(BUTTON_STUDIO_DEFAULT_CSS);
  }, []);

  return { customCss, setCustomCss, scopedCss, resetCss };
}

export function ButtonStudioStyleSection({
  customCss,
  onChange,
  onReset,
}: {
  customCss: string;
  onChange: (next: string) => void;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyCss = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(customCss);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }, [customCss]);

  return (
    <section
      id="button-styles"
      className="studio-styles"
      aria-labelledby="button-styles-heading"
    >
      <header className="studio-styles-header">
        <p className="studio-section-kicker">Tokens</p>
        <h2 id="button-styles-heading">Custom styles</h2>
        <p className="studio-styles-lead">
          Prototype token overrides against the live stage and matrices.
          Selectors like <code>.agency-button</code> are scoped automatically —
          promote keepers into <code>packages/react/styles.css</code>.
        </p>
      </header>

      <div className="studio-style-editor">
        <div className="studio-code-header">
          <span>Style overrides</span>
          <div className="studio-style-actions">
            <button type="button" className="studio-copy-btn" onClick={onReset}>
              Reset
            </button>
            <button type="button" className="studio-copy-btn" onClick={copyCss}>
              {copied ? "Copied" : "Copy CSS"}
            </button>
          </div>
        </div>
        <textarea
          className="studio-style-textarea"
          spellCheck={false}
          value={customCss}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Button style overrides"
        />
      </div>
    </section>
  );
}
