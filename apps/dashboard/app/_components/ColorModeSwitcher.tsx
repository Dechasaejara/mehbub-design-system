"use client";

import { useDashboardTheme } from "../../lib/dashboard-theme-context";

export function ColorModeSwitcher({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useDashboardTheme();

  return (
    <div
      className={compact ? "mode-switch mode-switch-compact" : "mode-switch"}
      role="group"
      aria-label="Color mode"
    >
      <button
        type="button"
        aria-pressed={mode === "light"}
        onClick={() => setMode("light")}
      >
        ☀{" "}
        {!compact ? <span>Light</span> : <span className="sr-only">Light</span>}
      </button>
      <button
        type="button"
        aria-pressed={mode === "dark"}
        onClick={() => setMode("dark")}
      >
        ◐ {!compact ? <span>Dark</span> : <span className="sr-only">Dark</span>}
      </button>
    </div>
  );
}
