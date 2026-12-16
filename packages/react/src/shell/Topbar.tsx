"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "@dechasaejara/utils";

export type TopbarSearchProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  submitAriaLabel?: string;
};

export type TopbarStyleOption = {
  value: string;
  label: string;
};

export type TopbarUtilitiesProps = {
  /** Compact design-style selector (e.g. Classic, Glassmorphism, Bento). */
  styleSelect?: {
    value: string;
    options: TopbarStyleOption[];
    onChange: (value: string) => void;
    ariaLabel?: string;
  };
  /** Light/Dark theme mode toggle button. */
  themeToggle?: {
    mode: "light" | "dark";
    onToggle: () => void;
    ariaLabel?: string;
  };
  /** Fullscreen toggle button (`true` uses native Fullscreen API). */
  fullscreen?:
    | boolean
    | {
        onToggle?: () => void;
        ariaLabel?: string;
      };
  /** Settings trigger button. */
  settings?: {
    onClick: () => void;
    ariaLabel?: string;
  };
};

export type TopbarProps = {
  /** Sidebar collapse / mobile drawer toggle handler. */
  onToggleSidebar?: () => void;
  sidebarExpanded?: boolean;
  sidebarToggleLabel?: string;
  /** Optional left-side content (e.g., Breadcrumb) placed after the toggle button. */
  left?: React.ReactNode;
  /** Optional built-in search input (`Search for Results...`) with search trigger button. */
  search?: TopbarSearchProps | boolean;
  /** Built-in Mehbub-style utility cluster (style selector, theme toggle, fullscreen, settings). */
  utilities?: TopbarUtilitiesProps;
  /** Custom right-side action items (rendered alongside `utilities`). */
  actions?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
};

export function Topbar({
  onToggleSidebar,
  sidebarExpanded = true,
  sidebarToggleLabel = "Toggle navigation",
  left,
  search,
  utilities,
  actions,
  ariaLabel = "Application topbar",
  className,
}: TopbarProps) {
  const searchConfig: TopbarSearchProps | null =
    search === true ? {} : search ? search : null;

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined" || !utilities?.fullscreen) return;
    const sync = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    sync();
    return () => document.removeEventListener("fullscreenchange", sync);
  }, [utilities?.fullscreen]);

  const handleFullscreenToggle = useCallback(() => {
    if (
      typeof utilities?.fullscreen === "object" &&
      utilities.fullscreen.onToggle
    ) {
      utilities.fullscreen.onToggle();
      return;
    }
    if (typeof document === "undefined") return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.();
    }
  }, [utilities?.fullscreen]);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const current =
      searchConfig?.value ?? searchInputRef.current?.value ?? "";
    searchConfig?.onSubmit?.(current);
  };

  const hasUtilities = Boolean(
    utilities &&
      (utilities.styleSelect ||
        utilities.themeToggle ||
        utilities.fullscreen ||
        utilities.settings),
  );

  return (
    <header
      className={cx("agency-topbar", className)}
      aria-label={ariaLabel}
    >
      <div className="agency-topbar-left">
        {onToggleSidebar ? (
          <button
            type="button"
            className="agency-topbar-icon-btn"
            onClick={onToggleSidebar}
            aria-label={sidebarToggleLabel}
            aria-expanded={sidebarExpanded}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        ) : null}

        {left ? <div className="agency-topbar-slot">{left}</div> : null}

        {searchConfig ? (
          <form
            role="search"
            className="agency-topbar-search"
            onSubmit={handleSearchSubmit}
          >
            <input
              ref={searchInputRef}
              type="search"
              className="agency-topbar-search-input"
              value={searchConfig.value}
              defaultValue={searchConfig.defaultValue}
              onChange={(event) => searchConfig.onChange?.(event.target.value)}
              placeholder={searchConfig.placeholder ?? "Search for Results..."}
              aria-label={searchConfig.ariaLabel ?? "Search"}
            />
            <button
              type="submit"
              className="agency-topbar-search-trigger"
              aria-label={searchConfig.submitAriaLabel ?? "Submit search"}
            >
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </form>
        ) : null}
      </div>

      {hasUtilities || actions ? (
        <div className="agency-topbar-right">
          {utilities?.styleSelect ? (
            <select
              className="agency-topbar-select"
              value={utilities.styleSelect.value}
              onChange={(event) =>
                utilities.styleSelect?.onChange(event.target.value)
              }
              aria-label={utilities.styleSelect.ariaLabel ?? "Design style"}
            >
              {utilities.styleSelect.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : null}

          {utilities?.themeToggle ? (
            <button
              type="button"
              className="agency-topbar-icon-btn"
              onClick={utilities.themeToggle.onToggle}
              aria-label={
                utilities.themeToggle.ariaLabel ??
                (utilities.themeToggle.mode === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode")
              }
              aria-pressed={utilities.themeToggle.mode === "dark"}
            >
              {utilities.themeToggle.mode === "dark" ? (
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
          ) : null}

          {utilities?.fullscreen ? (
            <button
              type="button"
              className="agency-topbar-icon-btn"
              onClick={handleFullscreenToggle}
              aria-label={
                (typeof utilities.fullscreen === "object"
                  ? utilities.fullscreen.ariaLabel
                  : undefined) ??
                (isFullscreen ? "Exit fullscreen" : "Enter fullscreen")
              }
              aria-pressed={isFullscreen}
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
                {isFullscreen ? (
                  <>
                    <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                    <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                    <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                    <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
                  </>
                ) : (
                  <>
                    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                  </>
                )}
              </svg>
            </button>
          ) : null}

          {utilities?.settings ? (
            <button
              type="button"
              className="agency-topbar-icon-btn"
              onClick={utilities.settings.onClick}
              aria-label={utilities.settings.ariaLabel ?? "Open settings"}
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
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
              </svg>
            </button>
          ) : null}

          {actions}
        </div>
      ) : null}
    </header>
  );
}
