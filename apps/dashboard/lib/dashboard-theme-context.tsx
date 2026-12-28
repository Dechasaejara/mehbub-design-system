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
  DESIGN_STYLES,
  normalizeDesignStyle,
  resolveTheme,
  themeToCssVariables,
  type DesignStyle,
  type ThemeMode,
} from "@dechasaejara/themes";
import designTokens from "../data/design-tokens.json";
import { downloadJson } from "./download-json";
import { downloadDesignTokensZip } from "./download-tokens-zip";
import { workspaceBrands, type WorkspaceBrand } from "./brands";

const MODE_STORAGE_KEY = "agency_color_mode";
const BRAND_STORAGE_KEY = "agency_active_brand";
const DESIGN_STYLE_STORAGE_KEY = "agency_design_style";
const CUSTOM_BRANDS_STORAGE_KEY = "agency_custom_brands";
const BRAND_OVERRIDES_STORAGE_KEY = "agency_brand_overrides";
const DENSITY_STORAGE_KEY = "agency_density";
const RADIUS_STORAGE_KEY = "agency_radius_scale";
const TYPE_SIZE_STORAGE_KEY = "agency_type_size";
const BRAND_COLOR_STORAGE_KEY = "agency_brand_color";

export type StudioDensity = "comfortable" | "compact";
export type StudioRadius = "sharp" | "default" | "round";

type DashboardThemeContextValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  designStyle: DesignStyle;
  setDesignStyle: (style: DesignStyle) => void;
  brands: WorkspaceBrand[];
  activeBrand: WorkspaceBrand;
  setActiveBrandId: (id: string) => void;
  addBrand: (brand: WorkspaceBrand) => void;
  updateBrand: (brand: WorkspaceBrand) => void;
  removeBrand: (id: string) => void;
  downloadTokensZip: () => void;
  exportThemeJson: () => void;
  exportCssVariablesJson: () => void;
  exportDesignTokensJson: () => void;
  density: StudioDensity;
  setDensity: (density: StudioDensity) => void;
  radiusScale: StudioRadius;
  setRadiusScale: (radius: StudioRadius) => void;
  typeSize: number;
  setTypeSize: (size: number) => void;
  brandColor: string;
  setBrandColor: (color: string) => void;
};

const DashboardThemeContext = createContext<DashboardThemeContextValue | null>(
  null,
);

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
  return stored === "dark" ? "dark" : "light";
}

function readStoredDesignStyle(): DesignStyle {
  // Modern (Mehbub) is the product default. Persist it when unset/invalid.
  if (typeof window === "undefined") return "modern";
  const stored = window.localStorage.getItem(DESIGN_STYLE_STORAGE_KEY);
  const normalized = normalizeDesignStyle(stored);
  if (stored && stored !== normalized) {
    window.localStorage.setItem(DESIGN_STYLE_STORAGE_KEY, normalized);
  }
  if (DESIGN_STYLES.includes(normalized as (typeof DESIGN_STYLES)[number])) {
    return normalized;
  }
  window.localStorage.setItem(DESIGN_STYLE_STORAGE_KEY, "modern");
  return "modern";
}

function readStoredCustomBrands(): WorkspaceBrand[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_BRANDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WorkspaceBrand[]) : [];
  } catch {
    return [];
  }
}

function readStoredOverrides(): Record<string, WorkspaceBrand> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(BRAND_OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, WorkspaceBrand>)
      : {};
  } catch {
    return {};
  }
}

function readStoredBrandId(allBrands: WorkspaceBrand[]): string {
  if (typeof window === "undefined") return allBrands[0]?.id ?? "egms";
  const stored = window.localStorage.getItem(BRAND_STORAGE_KEY);
  if (stored && allBrands.some((brand) => brand.id === stored)) {
    return stored;
  }
  return allBrands[0]?.id ?? "mehbub";
}

export function DashboardThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setModeState] = useState<ThemeMode>("light");
  const [designStyle, setDesignStyleState] = useState<DesignStyle>("modern");
  const [customBrands, setCustomBrands] = useState<WorkspaceBrand[]>([]);
  const [brandOverrides, setBrandOverrides] = useState<
    Record<string, WorkspaceBrand>
  >({});
  const [activeBrandId, setActiveBrandIdState] = useState(
    workspaceBrands[0]?.id ?? "mehbub",
  );
  const [density, setDensityState] = useState<StudioDensity>("comfortable");
  const [radiusScale, setRadiusScaleState] = useState<StudioRadius>("default");
  const [typeSize, setTypeSizeState] = useState(16);
  const [brandColor, setBrandColorState] = useState("");

  useEffect(() => {
    const storedCustom = readStoredCustomBrands();
    const storedOverrides = readStoredOverrides();
    const mergedBuiltins = workspaceBrands.map(
      (b) => storedOverrides[b.id] ?? b,
    );
    const combined = [...mergedBuiltins, ...storedCustom];
    setCustomBrands(storedCustom);
    setBrandOverrides(storedOverrides);
    setModeState(readStoredMode());
    setDesignStyleState(readStoredDesignStyle());
    setActiveBrandIdState(readStoredBrandId(combined));
    const storedDensity = window.localStorage.getItem(DENSITY_STORAGE_KEY);
    if (storedDensity === "compact" || storedDensity === "comfortable") {
      setDensityState(storedDensity);
    }
    const storedRadius = window.localStorage.getItem(RADIUS_STORAGE_KEY);
    if (
      storedRadius === "sharp" ||
      storedRadius === "default" ||
      storedRadius === "round"
    ) {
      setRadiusScaleState(storedRadius);
    }
    const storedType = Number(
      window.localStorage.getItem(TYPE_SIZE_STORAGE_KEY),
    );
    if (storedType >= 13 && storedType <= 20) setTypeSizeState(storedType);
    const storedColor = window.localStorage.getItem(BRAND_COLOR_STORAGE_KEY);
    if (storedColor && /^#[0-9a-fA-F]{6}$/.test(storedColor)) {
      setBrandColorState(storedColor);
    }
  }, []);

  const brands = useMemo(() => {
    const mergedBuiltins = workspaceBrands.map(
      (b) => brandOverrides[b.id] ?? b,
    );
    return [...mergedBuiltins, ...customBrands];
  }, [brandOverrides, customBrands]);

  const activeBrand = useMemo(
    () => brands.find((brand) => brand.id === activeBrandId) ?? brands[0],
    [brands, activeBrandId],
  );

  // Sync all brand CSS variables, mode, and design style onto <html> so portals
  // (Dialog, FormModal, Select, Combobox, Tooltip) and body inherit all brand colors.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.dataset.colorMode = mode;
    root.dataset.designStyle = designStyle;
    root.dataset.density = density;
    root.dataset.radius = radiusScale;
    root.classList.toggle("dark", mode === "dark");
    root.style.colorScheme = mode;
    root.style.fontSize = `${typeSize}px`;

    const vars = themeToCssVariables(activeBrand.theme, mode, { designStyle });
    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
    }
    const agencyRoot = document.querySelector<HTMLElement>(".agency-root");
    if (brandColor) {
      const onPrimary = readableOnColor(brandColor);
      root.dataset.brandContrast = onPrimary === "#111111" ? "dark" : "light";
      for (const target of [root, agencyRoot]) {
        if (!target) continue;
        target.style.setProperty("--accent-primary", brandColor);
        target.style.setProperty("--agency-color-primary", brandColor);
        target.style.setProperty("--agency-color-on-primary", onPrimary);
        target.style.setProperty(
          "--agency-color-primary-hover",
          `color-mix(in srgb, ${brandColor} 86%, ${mode === "dark" ? "#fff" : "#000"})`,
        );
      }
    }
    return () => {
      for (const key of Object.keys(vars)) {
        root.style.removeProperty(key);
      }
      delete root.dataset.brandContrast;
    };
  }, [
    activeBrand.theme,
    mode,
    designStyle,
    density,
    radiusScale,
    typeSize,
    brandColor,
  ]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(MODE_STORAGE_KEY, next);
  }, []);

  const setDesignStyle = useCallback((next: DesignStyle) => {
    const normalized = normalizeDesignStyle(next);
    setDesignStyleState(normalized);
    window.localStorage.setItem(DESIGN_STYLE_STORAGE_KEY, normalized);
  }, []);

  const setDensity = useCallback((next: StudioDensity) => {
    setDensityState(next);
    window.localStorage.setItem(DENSITY_STORAGE_KEY, next);
  }, []);

  const setRadiusScale = useCallback((next: StudioRadius) => {
    setRadiusScaleState(next);
    window.localStorage.setItem(RADIUS_STORAGE_KEY, next);
  }, []);

  const setTypeSize = useCallback((next: number) => {
    const clamped = Math.min(20, Math.max(13, next));
    setTypeSizeState(clamped);
    window.localStorage.setItem(TYPE_SIZE_STORAGE_KEY, String(clamped));
  }, []);

  const setBrandColor = useCallback((next: string) => {
    setBrandColorState(next);
    if (next) window.localStorage.setItem(BRAND_COLOR_STORAGE_KEY, next);
    else window.localStorage.removeItem(BRAND_COLOR_STORAGE_KEY);
  }, []);

  const setActiveBrandId = useCallback((id: string) => {
    setActiveBrandIdState(id);
    window.localStorage.setItem(BRAND_STORAGE_KEY, id);
  }, []);

  const addBrand = useCallback((brand: WorkspaceBrand) => {
    setCustomBrands((prev) => {
      const next = [...prev.filter((b) => b.id !== brand.id), brand];
      window.localStorage.setItem(
        CUSTOM_BRANDS_STORAGE_KEY,
        JSON.stringify(next),
      );
      return next;
    });
    setActiveBrandIdState(brand.id);
    window.localStorage.setItem(BRAND_STORAGE_KEY, brand.id);
  }, []);

  const updateBrand = useCallback((brand: WorkspaceBrand) => {
    const isBuiltin = workspaceBrands.some((b) => b.id === brand.id);
    if (isBuiltin) {
      setBrandOverrides((prev) => {
        const next = { ...prev, [brand.id]: brand };
        window.localStorage.setItem(
          BRAND_OVERRIDES_STORAGE_KEY,
          JSON.stringify(next),
        );
        return next;
      });
    } else {
      setCustomBrands((prev) => {
        const next = prev.map((b) => (b.id === brand.id ? brand : b));
        window.localStorage.setItem(
          CUSTOM_BRANDS_STORAGE_KEY,
          JSON.stringify(next),
        );
        return next;
      });
    }
    setActiveBrandIdState(brand.id);
    window.localStorage.setItem(BRAND_STORAGE_KEY, brand.id);
  }, []);

  const removeBrand = useCallback((id: string) => {
    setCustomBrands((prev) => {
      const next = prev.filter((b) => b.id !== id);
      window.localStorage.setItem(
        CUSTOM_BRANDS_STORAGE_KEY,
        JSON.stringify(next),
      );
      return next;
    });
    setActiveBrandIdState((current) => {
      if (current !== id) return current;
      const fallback = workspaceBrands[0]?.id ?? "egms";
      window.localStorage.setItem(BRAND_STORAGE_KEY, fallback);
      return fallback;
    });
  }, []);

  const downloadTokensZip = useCallback(() => {
    downloadDesignTokensZip({
      brandName: activeBrand.name,
      theme: activeBrand.theme,
      mode,
      designStyle,
    });
  }, [activeBrand, mode, designStyle]);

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
    const variables = themeToCssVariables(activeBrand.theme, mode, {
      designStyle,
    });
    downloadJson(`${slugify(activeBrand.name)}-css-variables-${mode}.json`, {
      schemaVersion: "1.0.0",
      exportedAt: new Date().toISOString(),
      colorMode: mode,
      brand: activeBrand.name,
      brandId: activeBrand.id,
      cssVariables: variables,
    });
  }, [activeBrand, mode, designStyle]);

  const exportDesignTokensJson = useCallback(() => {
    downloadJson("design-tokens.json", designTokens);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      designStyle,
      setDesignStyle,
      brands,
      activeBrand,
      setActiveBrandId,
      addBrand,
      updateBrand,
      removeBrand,
      downloadTokensZip,
      exportThemeJson,
      exportCssVariablesJson,
      exportDesignTokensJson,
      density,
      setDensity,
      radiusScale,
      setRadiusScale,
      typeSize,
      setTypeSize,
      brandColor,
      setBrandColor,
    }),
    [
      mode,
      setMode,
      designStyle,
      setDesignStyle,
      brands,
      activeBrand,
      setActiveBrandId,
      addBrand,
      updateBrand,
      removeBrand,
      downloadTokensZip,
      exportThemeJson,
      exportCssVariablesJson,
      exportDesignTokensJson,
      density,
      setDensity,
      radiusScale,
      setRadiusScale,
      typeSize,
      setTypeSize,
      brandColor,
      setBrandColor,
    ],
  );

  return (
    <DashboardThemeContext.Provider value={value}>
      <AgencyProvider
        theme={activeBrand.theme}
        mode={mode}
        designStyle={designStyle}
      >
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

function readableOnColor(hex: string) {
  const value = hex.replace("#", "");
  const r = Number.parseInt(value.slice(0, 2), 16) / 255;
  const g = Number.parseInt(value.slice(2, 4), 16) / 255;
  const b = Number.parseInt(value.slice(4, 6), 16) / 255;
  const channel = (part: number) =>
    part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  const luminance =
    0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  return luminance > 0.45 ? "#111111" : "#ffffff";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
