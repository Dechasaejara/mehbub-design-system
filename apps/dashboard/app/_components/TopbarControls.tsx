"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Avatar, Combobox, Select } from "@dechasaejara/react";
import { DESIGN_STYLES, type DesignStyle } from "@dechasaejara/themes";
import { getDashboardCatalog } from "../../lib/catalog";
import { useDashboardTheme } from "../../lib/dashboard-theme-context";

const STYLE_LABELS: Record<DesignStyle, string> = {
  modern: "Modern",
  minimalist: "Minimalist",
  flat: "Minimalist",
  glassmorphism: "Glassmorphism",
  neumorphism: "Neumorphism",
  neobrutalism: "Neobrutalism",
  clay: "Clay",
  bento: "Bento",
  editorial: "Editorial",
  dense: "Dense",
  y2k: "Y2K",
  aurora: "Aurora",
};

const STYLE_OPTIONS = DESIGN_STYLES.map((style) => ({
  value: style,
  label: STYLE_LABELS[style],
}));

export function TopbarSearch() {
  const router = useRouter();
  const options = useMemo(
    () =>
      getDashboardCatalog().components.map((component) => ({
        value: component.slug,
        label: component.name,
        description: component.categoryLabel,
      })),
    [],
  );

  return (
    <div className="topbar-search">
      <Combobox
        size="sm"
        placeholder="Search for Results..."
        searchPlaceholder="Search for Results..."
        options={options}
        onValueChange={(slug) => {
          if (slug) router.push(`/components/${slug}`);
        }}
      />
    </div>
  );
}

export function DesignStyleSelect() {
  const { designStyle, setDesignStyle } = useDashboardTheme();

  return (
    <div className="topbar-style">
      <Select
        size="sm"
        value={designStyle}
        options={STYLE_OPTIONS}
        onValueChange={(next) => setDesignStyle(next as DesignStyle)}
        placeholder="Modern"
      />
    </div>
  );
}

export function ModeToggle() {
  const { mode, setMode } = useDashboardTheme();
  const isDark = mode === "dark";

  return (
    <button
      type="button"
      className="agency-topbar-icon-btn"
      onClick={() => setMode(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  );
}

export function StudioAdjust() {
  const {
    density,
    setDensity,
    radiusScale,
    setRadiusScale,
    typeSize,
    setTypeSize,
    brandColor,
    setBrandColor,
  } = useDashboardTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="topbar-adjust">
      <button
        type="button"
        className="agency-topbar-icon-btn"
        aria-expanded={open}
        aria-controls="theme-adjust-panel"
        aria-label="Adjust brand color, density, corners, and text size"
        onClick={() => setOpen((value) => !value)}
      >
        Aa
      </button>
      {open ? (
        <div
          id="theme-adjust-panel"
          className="topbar-adjust-panel"
          role="dialog"
          aria-label="Theme and layout controls"
        >
          <label>
            Brand color
            <input
              type="color"
              value={brandColor || "#6d35e0"}
              onChange={(event) => setBrandColor(event.target.value)}
            />
          </label>
          <label>
            Density
            <select
              value={density}
              onChange={(event) =>
                setDensity(event.target.value as "comfortable" | "compact")
              }
            >
              <option value="comfortable">Comfortable</option>
              <option value="compact">Compact</option>
            </select>
          </label>
          <label>
            Corners
            <select
              value={radiusScale}
              onChange={(event) =>
                setRadiusScale(
                  event.target.value as "sharp" | "default" | "round",
                )
              }
            >
              <option value="sharp">Sharp</option>
              <option value="default">Default</option>
              <option value="round">Round</option>
            </select>
          </label>
          <label>
            Text size: {typeSize}px
            <input
              type="range"
              min={13}
              max={20}
              value={typeSize}
              onChange={(event) => setTypeSize(Number(event.target.value))}
            />
          </label>
        </div>
      ) : null}
    </div>
  );
}

export function TopbarTokensAction() {
  const { downloadTokensZip } = useDashboardTheme();
  return (
    <button
      type="button"
      className="agency-topbar-icon-btn"
      onClick={downloadTokensZip}
      aria-label="Download design tokens"
      title="Download design tokens"
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    </button>
  );
}

export function TopbarAvatar() {
  return (
    <button
      type="button"
      className="agency-topbar-icon-btn topbar-profile-btn"
      aria-label="Open profile menu"
      title="Profile"
    >
      <Avatar name="Decha" size="sm" />
    </button>
  );
}
