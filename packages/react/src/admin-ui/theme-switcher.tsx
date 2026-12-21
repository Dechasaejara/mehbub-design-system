"use client";

import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Button } from "../components/button.js";

export type ThemeSwitcherBrand = {
  id: string;
  label: string;
};

export type ThemeSwitcherProps = {
  mode: "light" | "dark";
  onModeChange: (mode: "light" | "dark") => void;
  brands?: ThemeSwitcherBrand[];
  brandId?: string;
  onBrandChange?: (brandId: string) => void;
  className?: string;
  brandLabel?: string;
  modeLabel?: string;
  lightLabel?: string;
  darkLabel?: string;
  modeIcon?: ReactNode;
};

function SunIcon() {
  return (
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
  );
}

function MoonIcon() {
  return (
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
      <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" />
    </svg>
  );
}

export function ThemeSwitcher({
  mode,
  onModeChange,
  brands,
  brandId,
  onBrandChange,
  className,
  brandLabel = "Brand",
  modeLabel,
  lightLabel = "Switch to light mode",
  darkLabel = "Switch to dark mode",
  modeIcon,
}: ThemeSwitcherProps) {
  const showBrand = Boolean(brands?.length && onBrandChange);
  const nextMode = mode === "dark" ? "light" : "dark";
  const resolvedModeLabel =
    modeLabel ?? (mode === "dark" ? lightLabel : darkLabel);

  return (
    <div className={cx("agency-theme-switcher", className)}>
      {showBrand ? (
        <select
          className="agency-theme-switcher-brand"
          value={brandId ?? brands![0]?.id}
          aria-label={brandLabel}
          onChange={(event) => onBrandChange?.(event.target.value)}
        >
          {brands!.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.label}
            </option>
          ))}
        </select>
      ) : null}
      <Button
        type="button"
        size="sm"
        variant="ghost"
        iconOnly
        className="agency-theme-switcher-mode"
        aria-label={resolvedModeLabel}
        aria-pressed={mode === "dark"}
        title={resolvedModeLabel}
        onClick={() => onModeChange(nextMode)}
        leadingIcon={modeIcon ?? (mode === "dark" ? <SunIcon /> : <MoonIcon />)}
      />
    </div>
  );
}
