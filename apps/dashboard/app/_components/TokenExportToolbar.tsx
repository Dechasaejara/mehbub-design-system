"use client";

import { Button } from "@dechasaejara/react";
import { useDashboardTheme } from "../../lib/dashboard-theme-context";

export function TokenExportToolbar() {
  const {
    exportDesignTokensJson,
    exportThemeJson,
    exportCssVariablesJson,
    activeBrand,
    mode,
  } = useDashboardTheme();

  return (
    <div className="token-export-toolbar">
      <p className="token-export-label">
        Export JSON for <strong>{activeBrand.name}</strong> ({mode} mode)
      </p>
      <div className="token-export-actions">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={exportDesignTokensJson}
        >
          Design tokens
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={exportThemeJson}
        >
          Theme
        </Button>
        <Button
          type="button"
          size="sm"
          variant="tertiary"
          onClick={exportCssVariablesJson}
        >
          CSS variables
        </Button>
      </div>
    </div>
  );
}
