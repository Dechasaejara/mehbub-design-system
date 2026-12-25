"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Avatar,
  Badge,
  BarChart,
  BentoGrid,
  BentoItem,
  Button,
  CaptionText,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  DataGrid,
  DateField,
  DonutChart,
  FormModal,
  Inline,
  InlineMessage,
  Input,
  PageStat,
  PageStatGrid,
  ProgressIndicator,
  Radio,
  RadioGroup,
  Select,
  Sparkline,
  Stack,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  Tag,
  type DataGridColumn,
} from "@dechasaejara/react";
import {
  deriveDarkModeColors,
  resolveTheme,
  type AgencyTheme,
  type ColorTokens,
} from "@dechasaejara/themes";
import { getDashboardCatalog } from "../../lib/catalog";
import { workspaceBrands, type WorkspaceBrand } from "../../lib/brands";
import { useDashboardTheme } from "../../lib/dashboard-theme-context";
import { TokenExportToolbar } from "./TokenExportToolbar";
import { WorkspaceRoute } from "./WorkspaceRoute";

const BUILTIN_IDS = new Set(workspaceBrands.map((b) => b.id));

const FONT_OPTIONS = [
  {
    value: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    label: "Inter",
  },
  {
    value: '"Plus Jakarta Sans", Inter, -apple-system, sans-serif',
    label: "Plus Jakarta Sans",
  },
  {
    value: '"DM Sans", Inter, -apple-system, sans-serif',
    label: "DM Sans",
  },
  {
    value: "Geist, Inter, -apple-system, sans-serif",
    label: "Geist",
  },
  {
    value: "Sora, Inter, -apple-system, sans-serif",
    label: "Sora",
  },
  {
    value: '"IBM Plex Sans", -apple-system, sans-serif',
    label: "IBM Plex Sans",
  },
  {
    value: "Manrope, Inter, -apple-system, sans-serif",
    label: "Manrope",
  },
  {
    value:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    label: "System UI",
  },
];

type SamplePalette = {
  primary: string;
  accent?: string;
  secondary?: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  success: string;
  danger: string;
};

type SampleThemePreset = {
  id: string;
  label: string;
  industry: string;
  description: string;
  light: SamplePalette;
  dark: SamplePalette;
  fontFamily: string;
  headingFamily: string;
};

function paletteToColors(palette: SamplePalette): ColorTokens {
  return {
    primary: palette.primary,
    onPrimary: contrastOnColor(palette.primary),
    ...(palette.accent
      ? {
          accent: palette.accent,
          onAccent: contrastOnColor(palette.accent),
        }
      : {}),
    ...(palette.secondary
      ? {
          secondary: palette.secondary,
          onSecondary: contrastOnColor(palette.secondary),
        }
      : {}),
    background: palette.background,
    surface: palette.surface,
    text: palette.text,
    muted: palette.muted,
    border: palette.border,
    success: palette.success,
    danger: palette.danger,
  };
}

const SAMPLE_THEME_PRESETS: SampleThemePreset[] = [
  {
    id: "egms-ministry",
    label: "EGMS Ministry",
    industry: "Public sector",
    description:
      "Ministry of Revenues seal — cerulean, gold emblem, and silver.",
    light: {
      primary: "#1874BB",
      accent: "#FFB800",
      secondary: "#BAC2CC",
      background: "#F3F8FC",
      surface: "#FFFFFF",
      text: "#12324A",
      muted: "#5B7388",
      border: "#C9D7E4",
      success: "#2E7D32",
      danger: "#C62828",
    },
    dark: {
      primary: "#4BA3E6",
      accent: "#FFC933",
      secondary: "#8A95A3",
      background: "#07131F",
      surface: "#0F2133",
      text: "#E8F2FA",
      muted: "#8FA8BD",
      border: "#243B52",
      success: "#4ADE80",
      danger: "#F87171",
    },
    fontFamily: FONT_OPTIONS[0].value,
    headingFamily: FONT_OPTIONS[0].value,
  },
  {
    id: "linear-indigo",
    label: "Linear Indigo",
    industry: "Developer Tools",
    description: "Precision indigo accent with cool slate neutrals.",
    light: {
      primary: "#5e6ad2",
      background: "#f7f8fa",
      surface: "#ffffff",
      text: "#111827",
      muted: "#6b7280",
      border: "#e5e7eb",
      success: "#10b981",
      danger: "#ef4444",
    },
    dark: {
      primary: "#8b93e8",
      background: "#0d0e12",
      surface: "#16171d",
      text: "#ececf1",
      muted: "#8b8f98",
      border: "#2a2d36",
      success: "#34d399",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[0].value,
    headingFamily: FONT_OPTIONS[0].value,
  },
  {
    id: "stripe-violet",
    label: "Stripe Violet",
    industry: "Fintech",
    description: "Vibrant blurple primary with crisp fintech surfaces.",
    light: {
      primary: "#635bff",
      background: "#f6f9fc",
      surface: "#ffffff",
      text: "#0a2540",
      muted: "#425466",
      border: "#e3e8ee",
      success: "#00d4b6",
      danger: "#df1b41",
    },
    dark: {
      primary: "#7a73ff",
      background: "#0a2540",
      surface: "#0f2f4f",
      text: "#eef3f9",
      muted: "#8ba0b5",
      border: "#1e3f5c",
      success: "#2dd4bf",
      danger: "#fb7185",
    },
    fontFamily: FONT_OPTIONS[1].value,
    headingFamily: FONT_OPTIONS[1].value,
  },
  {
    id: "vercel-monochrome",
    label: "Vercel Monochrome",
    industry: "Cloud Platform",
    description: "High-contrast monochrome black & zinc editorial system.",
    light: {
      primary: "#171717",
      background: "#fafafa",
      surface: "#ffffff",
      text: "#0a0a0a",
      muted: "#666666",
      border: "#eaeaea",
      success: "#0070f3",
      danger: "#e00000",
    },
    dark: {
      primary: "#ededed",
      background: "#000000",
      surface: "#0a0a0a",
      text: "#ededed",
      muted: "#888888",
      border: "#333333",
      success: "#3291ff",
      danger: "#ff5555",
    },
    fontFamily: FONT_OPTIONS[3].value,
    headingFamily: FONT_OPTIONS[3].value,
  },
  {
    id: "figma-electric",
    label: "Figma Electric",
    industry: "Design Studio",
    description: "Bright electric blue accent with clean canvas surfaces.",
    light: {
      primary: "#0d99ff",
      background: "#f5f5f5",
      surface: "#ffffff",
      text: "#1e1e1e",
      muted: "#6c6c6c",
      border: "#e6e6e6",
      success: "#14ae5c",
      danger: "#f24822",
    },
    dark: {
      primary: "#4db8ff",
      background: "#1e1e1e",
      surface: "#2c2c2c",
      text: "#f5f5f5",
      muted: "#a0a0a0",
      border: "#3d3d3d",
      success: "#3dd68c",
      danger: "#ff6b4a",
    },
    fontFamily: FONT_OPTIONS[0].value,
    headingFamily: FONT_OPTIONS[0].value,
  },
  {
    id: "supabase-emerald",
    label: "Supabase Emerald",
    industry: "Database & API",
    description: "Emerald green primary with calm neutral surfaces.",
    light: {
      primary: "#10b981",
      background: "#f8faf9",
      surface: "#ffffff",
      text: "#11181c",
      muted: "#687076",
      border: "#dfe3e6",
      success: "#16a34a",
      danger: "#e5484d",
    },
    dark: {
      primary: "#3ecf8e",
      background: "#1c1c1c",
      surface: "#242424",
      text: "#ededed",
      muted: "#8b949e",
      border: "#333333",
      success: "#4ade80",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[0].value,
    headingFamily: FONT_OPTIONS[0].value,
  },
  {
    id: "notion-warm-paper",
    label: "Notion Warm Paper",
    industry: "Productivity",
    description: "Warm stone paper canvas with editorial charcoal ink.",
    light: {
      primary: "#2f3437",
      background: "#f7f6f3",
      surface: "#ffffff",
      text: "#1f1f1f",
      muted: "#787774",
      border: "#e9e7e2",
      success: "#0f7b6c",
      danger: "#e03e3e",
    },
    dark: {
      primary: "#d4d4d0",
      background: "#191919",
      surface: "#202020",
      text: "#ebebea",
      muted: "#9b9b97",
      border: "#373737",
      success: "#2dd4bf",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[5].value,
    headingFamily: FONT_OPTIONS[5].value,
  },
  {
    id: "tailwind-sky",
    label: "Tailwind Sky",
    industry: "SaaS",
    description: "Sky blue primary paired with modern slate surfaces.",
    light: {
      primary: "#0284c7",
      background: "#f8fafc",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#64748b",
      border: "#e2e8f0",
      success: "#16a34a",
      danger: "#dc2626",
    },
    dark: {
      primary: "#38bdf8",
      background: "#0f172a",
      surface: "#1e293b",
      text: "#f1f5f9",
      muted: "#94a3b8",
      border: "#334155",
      success: "#4ade80",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[0].value,
    headingFamily: FONT_OPTIONS[0].value,
  },
  {
    id: "shopify-forest",
    label: "Shopify Forest",
    industry: "Commerce",
    description: "Deep merchant forest green on warm alabaster surfaces.",
    light: {
      primary: "#008060",
      background: "#f6f6f7",
      surface: "#ffffff",
      text: "#202223",
      muted: "#6d7175",
      border: "#e1e3e5",
      success: "#008060",
      danger: "#d72c0d",
    },
    dark: {
      primary: "#00a47c",
      background: "#1a1c1d",
      surface: "#2c2e2f",
      text: "#e3e5e7",
      muted: "#8c9196",
      border: "#44474a",
      success: "#00c389",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[2].value,
    headingFamily: FONT_OPTIONS[2].value,
  },
  {
    id: "airbnb-coral",
    label: "Airbnb Coral",
    industry: "Hospitality",
    description: "Signature coral-rose accent with warm inviting surfaces.",
    light: {
      primary: "#ff385c",
      background: "#fbfbfb",
      surface: "#ffffff",
      text: "#222222",
      muted: "#717171",
      border: "#dddddd",
      success: "#008a05",
      danger: "#c13515",
    },
    dark: {
      primary: "#ff5a75",
      background: "#222222",
      surface: "#2b2b2b",
      text: "#f7f7f7",
      muted: "#b0b0b0",
      border: "#484848",
      success: "#3dd68c",
      danger: "#ff6b4a",
    },
    fontFamily: FONT_OPTIONS[1].value,
    headingFamily: FONT_OPTIONS[1].value,
  },
  {
    id: "framer-amber",
    label: "Framer Amber",
    industry: "Creative Platform",
    description: "Bold amber-gold accent with warm cream canvas.",
    light: {
      primary: "#d97706",
      background: "#fffbeb",
      surface: "#ffffff",
      text: "#1c1917",
      muted: "#78716c",
      border: "#fde68a",
      success: "#15803d",
      danger: "#b91c1c",
    },
    dark: {
      primary: "#fbbf24",
      background: "#1c1917",
      surface: "#292524",
      text: "#fafaf9",
      muted: "#a8a29e",
      border: "#44403c",
      success: "#4ade80",
      danger: "#f87171",
    },
    fontFamily: FONT_OPTIONS[4].value,
    headingFamily: FONT_OPTIONS[4].value,
  },
];

const SAMPLE_THEME_OPTIONS = [
  { value: "custom", label: "Custom (pick your own)" },
  ...SAMPLE_THEME_PRESETS.map((preset) => ({
    value: preset.id,
    label: `${preset.label} — ${preset.industry}`,
  })),
];

const BRAND_COLUMNS: DataGridColumn[] = [
  { id: "name", label: "Brand", sortable: true, minWidth: "240px" },
  { id: "industry", label: "Industry", sortable: true, minWidth: "120px" },
  { id: "palette", label: "Palette", minWidth: "140px" },
  { id: "font", label: "Font", sortable: true, minWidth: "100px" },
  { id: "status", label: "Status", sortable: true, minWidth: "90px" },
  { id: "active", label: "Theme", align: "right", minWidth: "130px" },
];

type BrandDraft = {
  id?: string;
  name: string;
  industry: string;
  description: string;
  primary: string;
  accent: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  success: string;
  danger: string;
  fontFamily: string;
  headingFamily: string;
};

const INITIAL_DRAFT: BrandDraft = {
  name: "",
  industry: "SaaS",
  description: "",
  primary: "#2563eb",
  accent: "#f59e0b",
  secondary: "#94a3b8",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",
  success: "#16a34a",
  danger: "#dc2626",
  fontFamily: FONT_OPTIONS[0].value,
  headingFamily: FONT_OPTIONS[0].value,
};

function contrastOnColor(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#ffffff";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#0f172a" : "#ffffff";
}

function shortFontName(stack: string): string {
  return stack.split(",")[0]?.replace(/["']/g, "").trim() || stack;
}

function brandToDraft(
  brand: WorkspaceBrand,
  mode: "light" | "dark",
): BrandDraft {
  const resolved = resolveTheme(brand.theme, mode);
  const bodyFont =
    FONT_OPTIONS.find((f) => f.value === resolved.typography.fontFamily)
      ?.value ?? FONT_OPTIONS[0].value;
  const headFont =
    FONT_OPTIONS.find(
      (f) =>
        f.value ===
        (resolved.typography.headingFamily ?? resolved.typography.fontFamily),
    )?.value ?? bodyFont;

  return {
    id: brand.id,
    name: brand.name,
    industry: brand.industry,
    description: brand.description,
    primary: resolved.colors.primary,
    accent: resolved.colors.accent ?? resolved.colors.primary,
    secondary: resolved.colors.secondary ?? resolved.colors.muted,
    background: resolved.colors.background,
    surface: resolved.colors.surface,
    text: resolved.colors.text,
    muted: resolved.colors.muted,
    border: resolved.colors.border,
    success: resolved.colors.success ?? "#16a34a",
    danger: resolved.colors.danger ?? "#dc2626",
    fontFamily: bodyFont,
    headingFamily: headFont,
  };
}

export default function BrandLibraryPage() {
  const router = useRouter();
  const catalog = getDashboardCatalog();
  const {
    mode,
    designStyle,
    brands,
    activeBrand,
    setActiveBrandId,
    addBrand,
    updateBrand,
    removeBrand,
    downloadTokensZip,
  } = useDashboardTheme();

  const resolvedTheme = useMemo(
    () => resolveTheme(activeBrand.theme, mode),
    [activeBrand.theme, mode],
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState("custom");
  const [draft, setDraft] = useState<BrandDraft>(INITIAL_DRAFT);
  const [formError, setFormError] = useState<string | undefined>();

  // Interactive sample component state
  const [sampleRole, setSampleRole] = useState("designer");
  const [samplePlan, setSamplePlan] = useState("pro");
  const [sampleDate, setSampleDate] = useState("2026-12-15");
  const [sampleNotify, setSampleNotify] = useState(true);
  const [sampleChecked, setSampleChecked] = useState(true);

  // Keep the create/edit draft in sync with the active mode when a sample is selected.
  useEffect(() => {
    if (!modalOpen || selectedPreset === "custom") return;
    const preset = SAMPLE_THEME_PRESETS.find((p) => p.id === selectedPreset);
    if (!preset) return;
    const palette = mode === "dark" ? preset.dark : preset.light;
    setDraft((prev) => ({
      ...prev,
      primary: palette.primary,
      accent: palette.accent ?? palette.primary,
      secondary: palette.secondary ?? palette.muted,
      background: palette.background,
      surface: palette.surface,
      text: palette.text,
      muted: palette.muted,
      border: palette.border,
      success: palette.success,
      danger: palette.danger,
    }));
  }, [mode, modalOpen, selectedPreset]);

  const categoryChartData = useMemo(
    () =>
      (catalog.designElementCategories ?? []).slice(0, 6).map((cat) => ({
        label: cat.label.split(" ")[0],
        value: cat.components.length,
        tone: "primary" as const,
      })),
    [catalog.designElementCategories],
  );

  const maturityChartData = useMemo(() => {
    const counts: Record<string, number> = { stable: 0, beta: 0, other: 0 };
    for (const c of catalog.components) {
      if (c.maturity === "stable") counts.stable += 1;
      else if (c.maturity === "beta") counts.beta += 1;
      else counts.other += 1;
    }
    return [
      { label: "Stable", value: counts.stable, tone: "success" as const },
      { label: "Beta", value: counts.beta, tone: "primary" as const },
      ...(counts.other > 0
        ? [{ label: "Draft", value: counts.other, tone: "warning" as const }]
        : []),
    ];
  }, [catalog.components]);

  function openCreateModal() {
    setEditingId(null);
    setSelectedPreset("custom");
    setDraft(INITIAL_DRAFT);
    setFormError(undefined);
    setModalOpen(true);
  }

  function openEditModal(id: string) {
    const target = brands.find((b) => b.id === id);
    if (!target) return;
    setEditingId(target.id);
    setSelectedPreset("custom");
    setDraft(brandToDraft(target, mode));
    setFormError(undefined);
    setModalOpen(true);
  }

  function applySamplePreset(presetId: string) {
    setSelectedPreset(presetId);
    const preset = SAMPLE_THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const palette = mode === "dark" ? preset.dark : preset.light;
    setDraft((prev) => ({
      ...prev,
      name: editingId || prev.name.trim() ? prev.name : preset.label,
      industry: editingId ? prev.industry : preset.industry,
      description: editingId ? prev.description : preset.description,
      primary: palette.primary,
      accent: palette.accent ?? palette.primary,
      secondary: palette.secondary ?? palette.muted,
      background: palette.background,
      surface: palette.surface,
      text: palette.text,
      muted: palette.muted,
      border: palette.border,
      success: palette.success,
      danger: palette.danger,
      fontFamily: preset.fontFamily,
      headingFamily: preset.headingFamily,
    }));
    if (formError) setFormError(undefined);
  }

  function updateDraft<K extends keyof BrandDraft>(
    key: K,
    value: BrandDraft[K],
  ) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    // Manual palette/identity edits leave the sample starter so save uses draft.
    if (
      key === "primary" ||
      key === "accent" ||
      key === "secondary" ||
      key === "background" ||
      key === "surface" ||
      key === "text" ||
      key === "muted" ||
      key === "border" ||
      key === "success" ||
      key === "danger"
    ) {
      setSelectedPreset("custom");
    }
    if (formError) setFormError(undefined);
  }

  function handleSaveBrand() {
    const trimmedName = draft.name.trim();
    if (!trimmedName) {
      setFormError("Brand name is required.");
      return;
    }

    const pickedColors: ColorTokens = {
      primary: draft.primary,
      onPrimary: contrastOnColor(draft.primary),
      accent: draft.accent,
      onAccent: contrastOnColor(draft.accent),
      secondary: draft.secondary,
      onSecondary: contrastOnColor(draft.secondary),
      background: draft.background,
      surface: draft.surface,
      text: draft.text,
      muted: draft.muted,
      border: draft.border,
      success: draft.success,
      danger: draft.danger,
    };

    const existing = editingId
      ? brands.find((b) => b.id === editingId)
      : undefined;
    const samplePreset = SAMPLE_THEME_PRESETS.find(
      (p) => p.id === selectedPreset,
    );

    // Sample starters carry authored light + dark palettes. Custom brands keep
    // light on `theme.colors` and a full dark mode (picked or derived).
    const lightColors: ColorTokens = samplePreset
      ? paletteToColors(samplePreset.light)
      : mode === "light"
        ? pickedColors
        : (existing?.theme.colors ?? {
            primary: pickedColors.primary,
            onPrimary: pickedColors.onPrimary,
            accent: pickedColors.accent,
            onAccent: pickedColors.onAccent,
            secondary: pickedColors.secondary,
            onSecondary: pickedColors.onSecondary,
            background: INITIAL_DRAFT.background,
            surface: INITIAL_DRAFT.surface,
            text: INITIAL_DRAFT.text,
            muted: INITIAL_DRAFT.muted,
            border: INITIAL_DRAFT.border,
            success: pickedColors.success,
            danger: pickedColors.danger,
          });

    const darkColors: ColorTokens = samplePreset
      ? paletteToColors(samplePreset.dark)
      : mode === "dark"
        ? pickedColors
        : {
            ...deriveDarkModeColors(pickedColors),
            ...(existing?.theme.modes?.dark ?? {}),
            primary: pickedColors.primary,
            onPrimary: pickedColors.onPrimary,
            accent: pickedColors.accent,
            onAccent: pickedColors.onAccent,
            secondary: pickedColors.secondary,
            onSecondary: pickedColors.onSecondary,
            success: pickedColors.success,
            danger: pickedColors.danger,
          };

    const nextTheme: AgencyTheme = {
      ...(existing?.theme ?? {
        radius: { sm: "6px", md: "10px", lg: "14px", pill: "9999px" },
      }),
      name: trimmedName,
      colors: lightColors,
      modes: {
        ...(existing?.theme.modes ?? {}),
        dark: darkColors,
      },
      typography: {
        fontFamily: draft.fontFamily,
        headingFamily: draft.headingFamily,
      },
      radius: existing?.theme.radius ?? {
        sm: "6px",
        md: "10px",
        lg: "14px",
        pill: "9999px",
      },
    };

    if (existing) {
      updateBrand({
        ...existing,
        name: trimmedName,
        industry: draft.industry.trim() || existing.industry,
        description: draft.description.trim() || existing.description,
        theme: nextTheme,
      });
    } else {
      const slug =
        trimmedName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || `brand-${Date.now()}`;
      addBrand({
        id: brands.some((b) => b.id === slug) ? `${slug}-${Date.now()}` : slug,
        name: trimmedName,
        industry: draft.industry.trim() || "Custom",
        status: "Custom",
        version: "0.1.0",
        description:
          draft.description.trim() ||
          `Custom brand theme using ${shortFontName(draft.fontFamily)} and ${draft.primary}.`,
        theme: nextTheme,
      });
    }

    setModalOpen(false);
    setEditingId(null);
    setFormError(undefined);
  }

  const brandRowIds = useMemo(() => brands.map((b) => b.id), [brands]);
  const brandSearchValues = useMemo(
    () =>
      brands.map(
        (b) =>
          `${b.name} ${b.industry} ${b.status} ${shortFontName(b.theme.typography.fontFamily)}`,
      ),
    [brands],
  );
  const brandSortValues = useMemo(
    () =>
      brands.map((b) => ({
        name: b.name,
        industry: b.industry,
        font: shortFontName(b.theme.typography.fontFamily),
        status: b.status,
      })),
    [brands],
  );

  const brandRows = useMemo(
    () =>
      brands.map((brand) => {
        const isActive = brand.id === activeBrand.id;
        const isCustom = !BUILTIN_IDS.has(brand.id);
        const resolved = resolveTheme(brand.theme, mode);
        return [
          <Inline key={`${brand.id}-name`} gap="xs" align="center">
            <span
              className="table-dot"
              style={{ background: resolved.colors.primary }}
            />
            <strong>{brand.name}</strong>
          </Inline>,
          brand.industry,
          <Inline key={`${brand.id}-palette`} gap="xs" align="center">
            {[
              resolved.colors.primary,
              resolved.colors.accent ?? resolved.colors.primary,
              resolved.colors.secondary ?? resolved.colors.muted,
              resolved.colors.background,
              resolved.colors.surface,
            ].map((hex, i) => (
              <span
                key={`${brand.id}-c-${i}`}
                className="token-color"
                style={{ background: hex }}
                title={hex}
              />
            ))}
          </Inline>,
          shortFontName(brand.theme.typography.fontFamily),
          <Tag
            key={`${brand.id}-status`}
            tone={brand.status === "Live" ? "green" : "blue"}
          >
            {brand.status}
          </Tag>,
          <Inline key={`${brand.id}-actions`} gap="xs" align="center">
            <Button
              size="sm"
              variant={isActive ? "primary" : "secondary"}
              onClick={() => setActiveBrandId(brand.id)}
            >
              {isActive ? "Active" : "Activate"}
            </Button>
            {isCustom ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => removeBrand(brand.id)}
              >
                Remove
              </Button>
            ) : null}
          </Inline>,
        ];
      }),
    [brands, activeBrand.id, mode, setActiveBrandId, removeBrand],
  );

  return (
    <WorkspaceRoute
      title="Brand library"
      eyebrow="DESIGN SYSTEM STUDIO"
      description="Configure brand themes, inspect live design system infographics, and test components across all 11 design styles."
      platformVersion={catalog.reactVersion}
      actions={
        <>
          <Button variant="secondary" onClick={downloadTokensZip}>
            Download CSS tokens ↓
          </Button>
          <Button onClick={openCreateModal}>+ Add new brand</Button>
        </>
      }
    >
      <PageStatGrid>
        <Card variant="outlined" padding="md">
          <PageStat label="Components" value={catalog.componentCount} />
          <CaptionText>Token-driven React primitives</CaptionText>
        </Card>
        <Card variant="outlined" padding="md">
          <PageStat label="Design styles" value="11" />
          <CaptionText>Active: {designStyle}</CaptionText>
        </Card>
        <Card variant="outlined" padding="md">
          <PageStat
            label="Brands"
            value={String(brands.length).padStart(2, "0")}
          />
          <CaptionText>Active: {activeBrand.name}</CaptionText>
        </Card>
        <Card variant="outlined" padding="md">
          <PageStat label="React release" value={`v${catalog.reactVersion}`} />
          <CaptionText>{catalog.packageCount} workspace packages</CaptionText>
        </Card>
      </PageStatGrid>

      <BentoGrid>
        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Components by category</CardTitle>
              <CardDescription>
                Distribution across design system layers.
              </CardDescription>
            </CardHeader>
            <BarChart
              data={categoryChartData}
              height={170}
              ariaLabel="Components by category"
            />
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Component maturity</CardTitle>
              <CardDescription>
                Production readiness across the catalog.
              </CardDescription>
            </CardHeader>
            <DonutChart
              data={maturityChartData}
              centerLabel="Total"
              ariaLabel="Component maturity breakdown"
            />
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Catalog growth & coverage</CardTitle>
              <CardDescription>
                Component expansion across releases.
              </CardDescription>
            </CardHeader>
            <Stack gap="md">
              <Sparkline
                values={[12, 18, 24, 30, 39, catalog.componentCount]}
                labels={["v0.2", "v0.3", "v0.4", "v0.5", "v0.6", "v0.7"]}
                ariaLabel="Component count growth by version"
              />
              <Stack gap="xs">
                <Inline gap="xs" justify="between">
                  <CaptionText>Token adoption</CaptionText>
                  <CaptionText>100%</CaptionText>
                </Inline>
                <ProgressIndicator value={100} label="Token adoption" />
              </Stack>
            </Stack>
          </Card>
        </BentoItem>

        <BentoItem colSpan={2}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <Inline gap="sm" align="center" justify="between">
                <div>
                  <CardTitle>{activeBrand.name}</CardTitle>
                  <CardDescription>{activeBrand.description}</CardDescription>
                </div>
                <Inline gap="xs">
                  <Tag tone="green">{activeBrand.status}</Tag>
                  <Tag tone="blue">{designStyle}</Tag>
                  <Tag tone="neutral">{mode}</Tag>
                </Inline>
              </Inline>
            </CardHeader>

            <Stack gap="md">
              <Stack gap="xs">
                <CaptionText>PALETTE</CaptionText>
                <Inline gap="sm" align="center">
                  {[
                    { label: "Primary", value: resolvedTheme.colors.primary },
                    {
                      label: "Accent",
                      value:
                        resolvedTheme.colors.accent ??
                        resolvedTheme.colors.primary,
                    },
                    {
                      label: "Secondary",
                      value:
                        resolvedTheme.colors.secondary ??
                        resolvedTheme.colors.muted,
                    },
                    {
                      label: "Background",
                      value: resolvedTheme.colors.background,
                    },
                    { label: "Surface", value: resolvedTheme.colors.surface },
                  ].map((swatch) => (
                    <Inline
                      key={swatch.label}
                      gap="xs"
                      align="center"
                      className="brand-swatch-chip"
                    >
                      <span
                        className="token-color"
                        style={{ background: swatch.value }}
                      />
                      <span>
                        <strong>{swatch.label}</strong> · {swatch.value}
                      </span>
                    </Inline>
                  ))}
                </Inline>
              </Stack>

              <Stack gap="xs">
                <CaptionText>TYPOGRAPHY</CaptionText>
                <Inline gap="md" align="center">
                  <span>
                    <strong>Body:</strong>{" "}
                    {shortFontName(resolvedTheme.typography.fontFamily)}
                  </span>
                  <span>
                    <strong>Heading:</strong>{" "}
                    {shortFontName(
                      resolvedTheme.typography.headingFamily ??
                        resolvedTheme.typography.fontFamily,
                    )}
                  </span>
                </Inline>
              </Stack>
            </Stack>

            <CardFooter align="between">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => openEditModal(activeBrand.id)}
              >
                Edit active brand
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => router.push("/components/button")}
              >
                Open Button docs →
              </Button>
            </CardFooter>
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card
            variant="outlined"
            padding="md"
            id="tokens"
            className="detail-card"
          >
            <CardHeader>
              <CardTitle>Design tokens bundle</CardTitle>
              <CardDescription>
                Download CSS & JSON token files for {activeBrand.name}.
              </CardDescription>
            </CardHeader>

            <Stack gap="md">
              <Button fullWidth onClick={downloadTokensZip}>
                Download CSS folder (.zip) ↓
              </Button>
              <TokenExportToolbar />
            </Stack>
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Buttons & Navigation</CardTitle>
              <CardDescription>
                Live preview under {designStyle} ({mode}).
              </CardDescription>
            </CardHeader>
            <Stack gap="md">
              <Inline gap="xs" align="center">
                <Button size="sm" variant="primary">
                  Primary
                </Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="outline">
                  Outline
                </Button>
                <Button size="sm" variant="glass">
                  Glass
                </Button>
                <Button size="sm" variant="tinted">
                  Tinted
                </Button>
                <Button size="sm" variant="destructive">
                  Delete
                </Button>
              </Inline>
              <Tabs defaultValue="design" variant="pills" size="sm">
                <TabsList>
                  <TabsTrigger value="design">Design</TabsTrigger>
                  <TabsTrigger value="tokens">Tokens</TabsTrigger>
                  <TabsTrigger value="code">Code</TabsTrigger>
                </TabsList>
              </Tabs>
              <Accordion
                items={[
                  {
                    id: "tokens",
                    title: "How do design styles work?",
                    children:
                      "Switch the style preset in the topbar to re-skin every component using CSS tokens without changing your React code.",
                  },
                  {
                    id: "brands",
                    title: "Can I add multiple client brands?",
                    children:
                      "Yes — click Add new brand to customize colors and typography and export a ready-to-use CSS folder.",
                  },
                ]}
              />
            </Stack>
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Form controls</CardTitle>
              <CardDescription>
                Interactive inputs, selects, dates, and toggles.
              </CardDescription>
            </CardHeader>
            <Stack gap="sm">
              <Input
                size="sm"
                label="Workspace name"
                defaultValue={activeBrand.name}
              />
              <Select
                size="sm"
                label="Role"
                value={sampleRole}
                onValueChange={setSampleRole}
                options={[
                  { value: "designer", label: "Design Systems Lead" },
                  { value: "engineer", label: "Frontend Engineer" },
                  { value: "pm", label: "Product Manager" },
                ]}
              />
              <DateField
                size="sm"
                label="Release target"
                value={sampleDate}
                onValueChange={setSampleDate}
              />
              <Inline gap="md" align="center">
                <Switch
                  size="sm"
                  label="Auto-sync tokens"
                  checked={sampleNotify}
                  onCheckedChange={setSampleNotify}
                />
                <Checkbox
                  size="sm"
                  label="Dark mode ready"
                  checked={sampleChecked}
                  onChange={(e) => setSampleChecked(e.target.checked)}
                />
              </Inline>
            </Stack>
          </Card>
        </BentoItem>

        <BentoItem colSpan={1}>
          <Card variant="outlined" padding="md" className="detail-card">
            <CardHeader>
              <CardTitle>Feedback & Identity</CardTitle>
              <CardDescription>
                Avatars, badges, tags, radios, and alerts.
              </CardDescription>
            </CardHeader>
            <Stack gap="md">
              <Inline gap="sm" align="center">
                <Avatar name="Amina Yusuf" size="sm" />
                <Avatar name="Decha Saejara" size="sm" />
                <Badge value={4} tone="info" />
                <Badge dot label="Synced" tone="success" />
              </Inline>
              <Inline gap="xs" align="center">
                <Tag tone="green">Accessible</Tag>
                <Tag tone="blue">Token-driven</Tag>
                <Tag tone="amber">11 Styles</Tag>
                <Tag tone="neutral">Tree-shakable</Tag>
              </Inline>
              <RadioGroup
                name="sample-plan"
                orientation="horizontal"
                value={samplePlan}
                onValueChange={setSamplePlan}
              >
                <Radio value="starter" label="Starter" />
                <Radio value="pro" label="Pro" />
                <Radio value="enterprise" label="Enterprise" />
              </RadioGroup>
              <InlineMessage title="Theme active" tone="success">
                Previewing <strong>{activeBrand.name}</strong> in{" "}
                <strong>{designStyle}</strong> ({mode}).
              </InlineMessage>
            </Stack>
          </Card>
        </BentoItem>

        <BentoItem colSpan={3}>
          <Card variant="outlined" padding="md" id="brands">
            <CardHeader>
              <CardTitle>All brands ({brands.length})</CardTitle>
              <CardDescription>
                Search, sort, export, activate, or click Edit on any row to
                customize its colors and typography.
              </CardDescription>
            </CardHeader>

            <DataGrid
              columns={BRAND_COLUMNS}
              rows={brandRows}
              rowIds={brandRowIds}
              searchValues={brandSearchValues}
              sortValues={brandSortValues}
              empty="No brands match your search."
              exportFilename="mehbub-brands"
              onEditRow={openEditModal}
              createAction={
                <Button size="sm" onClick={openCreateModal}>
                  + Add new brand
                </Button>
              }
              features={{
                search: true,
                sorting: true,
                pagination: brands.length > 5,
                rowNumbers: true,
                columnVisibility: true,
                density: true,
                export: true,
                edit: true,
                view: false,
              }}
            />
          </Card>
        </BentoItem>
      </BentoGrid>

      <FormModal
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open);
          if (!open) setEditingId(null);
        }}
        title={editingId ? "Edit brand" : "Add new brand"}
        description="Configure brand identity, palette colors, and typography. Changes apply across all components immediately."
        size="lg"
        submitLabel={editingId ? "Save changes" : "Create brand"}
        error={formError}
        onSubmit={handleSaveBrand}
      >
        <Stack gap="md">
          <Select
            label="Sample theme starter (includes light + dark palettes)"
            size="sm"
            value={selectedPreset}
            options={SAMPLE_THEME_OPTIONS}
            onValueChange={applySamplePreset}
          />

          <Inline gap="md" align="start">
            <div className="brand-field-grow">
              <Input
                label="Brand name"
                placeholder="e.g. Acme Studio"
                value={draft.name}
                onChange={(e) => updateDraft("name", e.target.value)}
                required
              />
            </div>
            <div className="brand-field-grow">
              <Input
                label="Industry"
                placeholder="e.g. Fintech, SaaS, Healthcare"
                value={draft.industry}
                onChange={(e) => updateDraft("industry", e.target.value)}
              />
            </div>
          </Inline>

          <Input
            label="Description"
            placeholder="Short summary of this brand system"
            value={draft.description}
            onChange={(e) => updateDraft("description", e.target.value)}
          />

          <Stack gap="xs">
            <CaptionText>BRAND COLORS ({mode.toUpperCase()} MODE)</CaptionText>
            <div className="color-picker-grid">
              {(
                [
                  { key: "primary", label: "Primary (blue)" },
                  { key: "accent", label: "Accent (gold)" },
                  { key: "secondary", label: "Secondary (silver)" },
                  { key: "background", label: "Background" },
                  { key: "surface", label: "Surface" },
                  { key: "text", label: "Text" },
                  { key: "muted", label: "Muted text" },
                  { key: "border", label: "Border" },
                  { key: "success", label: "Success" },
                  { key: "danger", label: "Danger" },
                ] as const
              ).map(({ key, label }) => (
                <div key={key} className="color-picker-item">
                  <label
                    className="color-picker-label"
                    htmlFor={`color-${key}`}
                  >
                    {label}
                  </label>
                  <Inline gap="xs" align="center">
                    <input
                      id={`color-${key}`}
                      type="color"
                      className="color-picker-swatch"
                      value={draft[key]}
                      onChange={(e) => updateDraft(key, e.target.value)}
                    />
                    <Input
                      size="sm"
                      aria-label={`${label} hex value`}
                      value={draft[key]}
                      onChange={(e) => updateDraft(key, e.target.value)}
                    />
                  </Inline>
                </div>
              ))}
            </div>
          </Stack>

          <Stack gap="xs">
            <CaptionText>TYPOGRAPHY</CaptionText>
            <Inline gap="md" align="start">
              <div className="brand-field-grow">
                <Select
                  label="Body font"
                  size="sm"
                  value={draft.fontFamily}
                  options={FONT_OPTIONS}
                  onValueChange={(value) => updateDraft("fontFamily", value)}
                />
              </div>
              <div className="brand-field-grow">
                <Select
                  label="Heading font"
                  size="sm"
                  value={draft.headingFamily}
                  options={FONT_OPTIONS}
                  onValueChange={(value) => updateDraft("headingFamily", value)}
                />
              </div>
            </Inline>
          </Stack>

          <div
            className="brand-live-preview"
            style={{
              background: draft.background,
              color: draft.text,
              borderColor: draft.border,
              fontFamily: draft.fontFamily,
            }}
          >
            <Inline gap="sm" align="center" justify="between">
              <div
                style={{
                  background: draft.surface,
                  border: `1px solid ${draft.border}`,
                  borderRadius: 8,
                  padding: "8px 12px",
                }}
              >
                <strong style={{ fontFamily: draft.headingFamily }}>
                  {draft.name.trim() || "Brand Preview"}
                </strong>
                <div style={{ fontSize: 12, color: draft.muted }}>
                  {shortFontName(draft.fontFamily)} · {draft.primary} ·{" "}
                  {draft.accent}
                </div>
              </div>
              <Inline gap="xs" align="center">
                <span
                  className="brand-preview-pill"
                  style={{
                    background: draft.primary,
                    color: contrastOnColor(draft.primary),
                  }}
                >
                  Primary
                </span>
                <span
                  className="brand-preview-pill"
                  style={{
                    background: draft.accent,
                    color: contrastOnColor(draft.accent),
                  }}
                >
                  Accent
                </span>
                <span
                  className="brand-preview-pill"
                  style={{
                    background: draft.secondary,
                    color: contrastOnColor(draft.secondary),
                  }}
                >
                  Secondary
                </span>
              </Inline>
            </Inline>
          </div>
        </Stack>
      </FormModal>
    </WorkspaceRoute>
  );
}
