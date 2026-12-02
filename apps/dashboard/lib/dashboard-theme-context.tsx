"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AgencyProvider } from "@dechasaejara/react";
import {
  resolveTheme,
  themeToCssVariables,
  type ThemeMode,
} from "@dechasaejara/themes";
import designTokens from "../data/design-tokens.json";
import { downloadJson } from "./download-json";
import { workspaceBrands, type WorkspaceBrand } from "./brands";

const MODE_STORAGE_KEY = "agency_color_mode";
const BRAND_STORAGE_KEY = "agency_active_brand";

type DashboardThemeContextValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  activeBrand: WorkspaceBrand;
  setActiveBrandId: (id: string) => void;
  exportThemeJson: () => void;
  exportCssVariablesJson: () => void;
  exportDesignTokensJson: () => void;
};

const DashboardThemeContext = createContext<DashboardThemeContextValue | null>(
  null,
);

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
  return stored === "dark" ? "dark" : "light";
}

function readStoredBrandId(): string {
  if (typeof window === "undefined") return workspaceBrands[0]?.id ?? "egms";
  const stored = window.localStorage.getItem(BRAND_STORAGE_KEY);
  if (stored && workspaceBrands.some((brand) => brand.id === stored)) {
    return stored;
  }
  return workspaceBrands[0]?.id ?? "egms";
}

export function DashboardThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setModeState] = useState<ThemeMode>("light");
  const [activeBrandId, setActiveBrandIdState] = useState(
    workspaceBrands[0]?.id ?? "egms",
  );

  useEffect(() => {
    setModeState(readStoredMode());
    setActiveBrandIdState(readStoredBrandId());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.colorMode = mode;
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const activeBrand = useMemo(
    () =>
      workspaceBrands.find((brand) => brand.id === activeBrandId) ??
      workspaceBrands[0],
    [activeBrandId],
  );

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(MODE_STORAGE_KEY, next);
  }, []);

  const setActiveBrandId = useCallback((id: string) => {
    setActiveBrandIdState(id);
    window.localStorage.setItem(BRAND_STORAGE_KEY, id);
  }, []);

  const exportThemeJson = useCallback(() => {
    const resolved = resolveTheme(activeBrand.theme, mode);
    downloadJson(`${slugify(activeBrand.name)}-theme-${mode}.json`, {
      schemaVersion: "1.0.0",
      exportedAt: new Date().toISOString(),
      colorMode: mode,
      brand: activeBrand.name,
      brandId: activeBrand.id,
      theme: resolved,
      sourceTheme: activeBrand.theme,
    });
  }, [activeBrand, mode]);

  const exportCssVariablesJson = useCallback(() => {
    const variables = themeToCssVariables(activeBrand.theme, mode);
    downloadJson(`${slugify(activeBrand.name)}-css-variables-${mode}.json`, {
      schemaVersion: "1.0.0",
      exportedAt: new Date().toISOString(),
      colorMode: mode,
      brand: activeBrand.name,
      brandId: activeBrand.id,
      cssVariables: variables,
    });
  }, [activeBrand, mode]);

  const exportDesignTokensJson = useCallback(() => {
    downloadJson("design-tokens.json", designTokens);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      activeBrand,
      setActiveBrandId,
      exportThemeJson,
      exportCssVariablesJson,
      exportDesignTokensJson,
    }),
    [
      mode,
      setMode,
      activeBrand,
      setActiveBrandId,
      exportThemeJson,
      exportCssVariablesJson,
      exportDesignTokensJson,
    ],
  );

  return (
    <DashboardThemeContext.Provider value={value}>
      <AgencyProvider theme={activeBrand.theme} mode={mode}>
        {children}
      </AgencyProvider>
    </DashboardThemeContext.Provider>
  );
}

export function useDashboardTheme() {
  const context = useContext(DashboardThemeContext);
  if (!context) {
    throw new Error("useDashboardTheme requires DashboardThemeProvider.");
  }
  return context;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
