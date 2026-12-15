"use client";

import { Button, CaptionText, Inline, Stack } from "@dechasaejara/react";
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
    <Stack gap="xs" className="token-export-toolbar">
      <CaptionText>
        Export JSON for <strong>{activeBrand.name}</strong> ({mode} mode)
      </CaptionText>
      <Inline gap="xs" align="center">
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
          variant="outline"
          onClick={exportCssVariablesJson}
        >
          CSS variables
        </Button>
      </Inline>
    </Stack>
  );
}
