import { primitiveTokens, semanticTokens } from "@dechasaejara/tokens";

export type ColorTokens = {
  primary: string;
  onPrimary: string;
  /** Brand highlight (e.g. EGMS seal gold). Falls back to primary in CSS. */
  accent?: string;
  onAccent?: string;
  /** Supporting brand color (e.g. seal silver). */
  secondary?: string;
  onSecondary?: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  danger?: string;
  success?: string;
  warning?: string;
};

export type ThemeMode = "light" | "dark";
export type ThemeShadow = {
  color: string;
  offsetX: number;
  offsetY: number;
  blur: number;
  spread?: number;
  opacity: number;
};
export type ThemeColors = ColorTokens;

export type ComponentTokens = {
  button?: {
    radius?: string;
    paddingX?: string;
    paddingY?: string;
    fontWeight?: number | string;
    bg?: string;
    fg?: string;
  };
  card?: { radius?: string; padding?: string; bg?: string };
  input?: {
    radius?: string;
    paddingX?: string;
    paddingY?: string;
    border?: string;
  };
};

export type BrandAssets = {
  logo?: string;
  logoMark?: string;
  icons?: Record<string, string>;
};

export type AgencyTheme = {
  name: string;
  colors: ColorTokens;
  modes?: Partial<Record<ThemeMode, Partial<ColorTokens>>>;
  typography: { fontFamily: string; headingFamily?: string };
  spacing?: Record<string, number | string>;
  radius: { sm: string; md: string; lg: string; pill: string };
  shadows?: Record<string, ThemeShadow>;
  components?: ComponentTokens;
  assets?: BrandAssets;
  schemaVersion?: string;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function deepMerge<T>(base: T, override: Partial<T> | undefined): T {
  if (!override) return structuredClone(base);
  if (!isObject(base) || !isObject(override)) return (override as T) ?? base;
  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const current = result[key];
    result[key] =
      isObject(current) && isObject(value)
        ? deepMerge(current, value)
        : structuredClone(value);
  }
  return result as T;
}

export const defaultTheme: AgencyTheme = {
  name: "Agency Default",
  schemaVersion: "1.0.0",
  colors: {
    primary: semanticTokens.light.accentPrimary,
    onPrimary: primitiveTokens.color.white,
    background: semanticTokens.light.surfaceCanvas,
    surface: semanticTokens.light.surfaceCard,
    text: semanticTokens.light.textPrimary,
    muted: semanticTokens.light.textMuted,
    border: semanticTokens.light.borderSubtle,
    danger: semanticTokens.light.danger,
    success: semanticTokens.light.success,
    warning: semanticTokens.light.warning,
  },
  modes: {
    dark: {
      primary: semanticTokens.dark.accentPrimary,
      onPrimary: semanticTokens.dark.surfaceCanvas,
      background: semanticTokens.dark.surfaceCanvas,
      surface: semanticTokens.dark.surfaceCard,
      text: semanticTokens.dark.textPrimary,
      muted: semanticTokens.dark.textMuted,
      border: semanticTokens.dark.borderSubtle,
      danger: semanticTokens.dark.danger,
      success: semanticTokens.dark.success,
      warning: semanticTokens.dark.warning,
    },
  },
  typography: {
    fontFamily: '"IBM Plex Sans", Inter, ui-sans-serif, system-ui, sans-serif',
  },
  spacing: { ...primitiveTokens.spacing },
  radius: {
    sm: primitiveTokens.radius.sm,
    md: primitiveTokens.radius.md,
    lg: primitiveTokens.radius.lg,
    pill: primitiveTokens.radius.full,
  },
  shadows: {
    sm: {
      color: "#0F172A",
      offsetX: 0,
      offsetY: 1,
      blur: 2,
      spread: 0,
      opacity: 0.08,
    },
    md: {
      color: "#0F172A",
      offsetX: 0,
      offsetY: 4,
      blur: 12,
      spread: 0,
      opacity: 0.12,
    },
  },
  components: {
    button: {
      radius: "var(--agency-radius-md)",
      paddingX: "16px",
      paddingY: "10px",
      fontWeight: 600,
    },
    card: { radius: "var(--agency-radius-lg)", padding: "16px" },
    input: {
      radius: "var(--agency-radius-md)",
      paddingX: "12px",
      paddingY: "10px",
    },
  },
  assets: {},
};

export function createTheme(
  partial: Partial<AgencyTheme> & Pick<AgencyTheme, "name">,
): AgencyTheme {
  // Do not inherit Mehbub `modes.dark` by default — resolveTheme derives dark
  // from the brand's light colors unless the author passes `modes` explicitly.
  const { modes, ...rest } = partial;
  const base = extendTheme({ ...defaultTheme, modes: undefined }, rest);
  return modes ? extendTheme(base, { modes }) : base;
}

/** Non-mutating deep merge of theme overrides onto a base theme. */
export function extendTheme(
  base: AgencyTheme,
  overrides: Partial<AgencyTheme> = {},
): AgencyTheme {
  const frozenBase = structuredClone(base);
  const next = deepMerge(frozenBase, overrides);
  if (process.env.NODE_ENV !== "production") {
    Object.freeze(frozenBase);
  }
  return next;
}

/**
 * Build a usable dark palette from a brand's light colors.
 * Keeps the brand accent; derives surfaces/text so dark mode is never stuck on
 * Mehbub defaults when `theme.modes.dark` is missing or partial.
 */
export function deriveDarkModeColors(light: ColorTokens): ColorTokens {
  return {
    primary: light.primary,
    onPrimary: light.onPrimary,
    accent: light.accent,
    onAccent: light.onAccent,
    secondary: light.secondary,
    onSecondary: light.onSecondary,
    background: "#0f172a",
    surface: "#1e293b",
    text: "#f1f5f9",
    muted: "#94a3b8",
    border: "#334155",
    danger: light.danger ?? semanticTokens.dark.danger,
    success: light.success ?? semanticTokens.dark.success,
    warning: light.warning ?? semanticTokens.dark.warning,
  };
}

export function resolveTheme(
  theme: AgencyTheme,
  mode: ThemeMode = "light",
): AgencyTheme {
  const brandMode = mode === "dark" ? theme.modes?.dark : undefined;
  // Prefer brand-authored dark tokens; otherwise derive from this brand's light
  // palette — never force defaultTheme (Mehbub) dark over a custom brand.
  const darkColors =
    mode === "dark"
      ? {
          ...deriveDarkModeColors(theme.colors),
          ...brandMode,
        }
      : undefined;
  return {
    ...defaultTheme,
    ...theme,
    colors: {
      ...defaultTheme.colors,
      ...theme.colors,
      ...darkColors,
    },
    modes: theme.modes,
    components: deepMerge(defaultTheme.components ?? {}, theme.components),
    assets: deepMerge(defaultTheme.assets ?? {}, theme.assets),
  };
}

function shadowToCss(shadow: ThemeShadow): string {
  const alpha = Math.max(0, Math.min(1, shadow.opacity));
  const rgb = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(shadow.color);
  const color = rgb
    ? `rgba(${parseInt(rgb[1], 16)}, ${parseInt(rgb[2], 16)}, ${parseInt(rgb[3], 16)}, ${alpha})`
    : shadow.color;
  return `${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.spread ?? 0}px ${color}`;
}

/**
 * Design styles control geometry and material (radius, shadow, glass).
 * Brand themes control palette and typography only.
 * `modern` is the Mehbub admin-shell preset (owned by `styles/presets/modern.css`).
 * The 11 production styles follow the studio reference set. `flat` remains a
 * legacy alias of `minimalist` so existing apps keep compiling.
 */
export const DESIGN_STYLES = [
  "modern",
  "minimalist",
  "glassmorphism",
  "neumorphism",
  "neobrutalism",
  "clay",
  "bento",
  "editorial",
  "dense",
  "y2k",
  "aurora",
] as const;
export const LEGACY_DESIGN_STYLES = ["flat"] as const;
export type DesignStyle =
  (typeof DESIGN_STYLES)[number] | (typeof LEGACY_DESIGN_STYLES)[number];

export function normalizeDesignStyle(
  value: string | null | undefined,
): DesignStyle {
  if (value === "flat") return "minimalist";
  if (DESIGN_STYLES.includes(value as (typeof DESIGN_STYLES)[number])) {
    return value as DesignStyle;
  }
  return "modern";
}

export type ThemeCssVariableOptions = {
  designStyle?: DesignStyle;
};

const GEOMETRY_VARIABLE =
  /^--agency-(radius-|shadow-)|-(radius|shadow|border-width)$/;

export function themeToCssVariables(
  theme: AgencyTheme,
  mode: ThemeMode = "light",
  options: ThemeCssVariableOptions = {},
): Record<string, string> {
  const resolved = resolveTheme(theme, mode);
  const modeSemantics =
    mode === "dark" ? semanticTokens.dark : semanticTokens.light;
  // Brand palette drives the full studio chrome. Sidebar/topbar stay cohesive
  // (same elevated surface) while canvas/accent/text follow the active brand.
  // `options.designStyle` is accepted for API stability; geometry stays preset-owned.
  const brandAccent = resolved.colors.accent ?? resolved.colors.primary;
  const brandOnAccent =
    resolved.colors.onAccent ?? resolved.colors.onPrimary ?? "#ffffff";
  const brandSecondary = resolved.colors.secondary ?? resolved.colors.muted;
  const brandOnSecondary = resolved.colors.onSecondary ?? resolved.colors.text;
  const shellSurfaces = {
    canvas: resolved.colors.background,
    sidebar: resolved.colors.surface,
    topbar: resolved.colors.surface,
    card: resolved.colors.surface,
    text: resolved.colors.text,
    muted: resolved.colors.muted,
    border: resolved.colors.border,
    accent: resolved.colors.primary,
    onAccent: resolved.colors.onPrimary,
    highlight: brandAccent,
    onHighlight: brandOnAccent,
    secondary: brandSecondary,
    onSecondary: brandOnSecondary,
  };
  const variables: Record<string, string> = {
    // Semantic mode tokens
    "--surface-canvas": shellSurfaces.canvas,
    "--surface-sidebar": shellSurfaces.sidebar,
    "--surface-topbar": shellSurfaces.topbar,
    "--surface-card": shellSurfaces.card,
    "--text-primary": shellSurfaces.text,
    "--text-muted": shellSurfaces.muted,
    "--border-subtle": shellSurfaces.border,
    "--accent-primary": shellSurfaces.accent,
    "--accent-secondary": shellSurfaces.highlight,
    "--brand-secondary": shellSurfaces.secondary,
    "--glass-blur": semanticTokens.shared.glassBlur,
    "--shadow-card": modeSemantics.shadowCard,
    "--shadow-topbar": modeSemantics.shadowTopbar,
    "--text-micro-label": semanticTokens.shared.textMicroLabel.shorthand,
    "--text-micro-label-size": semanticTokens.shared.textMicroLabel.fontSize,
    "--text-micro-label-tracking":
      semanticTokens.shared.textMicroLabel.letterSpacing,
    "--text-micro-label-weight":
      semanticTokens.shared.textMicroLabel.fontWeight,
    "--text-micro-label-transform":
      semanticTokens.shared.textMicroLabel.textTransform,
    // Semantic (preferred)
    "--agency-color-bg-background": shellSurfaces.canvas,
    "--agency-color-bg-surface": shellSurfaces.card,
    "--agency-color-text-primary": shellSurfaces.text,
    "--agency-color-text-muted": shellSurfaces.muted,
    "--agency-color-border-default": shellSurfaces.border,
    "--agency-color-action-primary": shellSurfaces.accent,
    "--agency-color-action-on-primary": shellSurfaces.onAccent,
    "--agency-color-action-accent": shellSurfaces.highlight,
    "--agency-color-action-on-accent": shellSurfaces.onHighlight,
    "--agency-color-action-secondary": shellSurfaces.secondary,
    "--agency-color-action-on-secondary": shellSurfaces.onSecondary,
    "--agency-color-danger":
      resolved.colors.danger ??
      (mode === "dark"
        ? semanticTokens.dark.danger
        : semanticTokens.light.danger),
    "--agency-color-success":
      resolved.colors.success ??
      (mode === "dark"
        ? semanticTokens.dark.success
        : semanticTokens.light.success),
    "--agency-color-warning":
      resolved.colors.warning ??
      (mode === "dark"
        ? semanticTokens.dark.warning
        : semanticTokens.light.warning),
    "--agency-color-on-danger":
      mode === "dark"
        ? semanticTokens.dark.onDanger
        : semanticTokens.light.onDanger,
    "--agency-color-border-control":
      mode === "dark"
        ? semanticTokens.dark.borderControl
        : semanticTokens.light.borderControl,
    "--agency-color-focus":
      mode === "dark" ? semanticTokens.dark.focus : semanticTokens.light.focus,
    "--agency-color-highlight":
      mode === "dark"
        ? semanticTokens.dark.highlight
        : semanticTokens.light.highlight,
    "--agency-color-primary-hover":
      mode === "dark"
        ? semanticTokens.dark.accentPrimaryHover
        : semanticTokens.light.accentPrimaryHover,
    "--agency-color-primary-subtle":
      mode === "dark"
        ? semanticTokens.dark.accentPrimarySubtle
        : semanticTokens.light.accentPrimarySubtle,
    "--agency-color-bg-sunken":
      mode === "dark"
        ? semanticTokens.dark.surfaceSunken
        : semanticTokens.light.surfaceSunken,
    "--color-canvas": shellSurfaces.canvas,
    "--color-surface": shellSurfaces.card,
    "--color-surface-sunken":
      mode === "dark"
        ? semanticTokens.dark.surfaceSunken
        : semanticTokens.light.surfaceSunken,
    "--color-text": shellSurfaces.text,
    "--color-text-muted": shellSurfaces.muted,
    "--color-border": shellSurfaces.border,
    "--color-border-control":
      mode === "dark"
        ? semanticTokens.dark.borderControl
        : semanticTokens.light.borderControl,
    "--color-primary": shellSurfaces.accent,
    "--color-primary-hover":
      mode === "dark"
        ? semanticTokens.dark.accentPrimaryHover
        : semanticTokens.light.accentPrimaryHover,
    "--color-on-primary": shellSurfaces.onAccent,
    "--color-primary-subtle":
      mode === "dark"
        ? semanticTokens.dark.accentPrimarySubtle
        : semanticTokens.light.accentPrimarySubtle,
    "--color-focus":
      mode === "dark" ? semanticTokens.dark.focus : semanticTokens.light.focus,
    "--color-highlight":
      mode === "dark"
        ? semanticTokens.dark.highlight
        : semanticTokens.light.highlight,
    "--color-success":
      resolved.colors.success ??
      (mode === "dark"
        ? semanticTokens.dark.success
        : semanticTokens.light.success),
    "--color-warning":
      resolved.colors.warning ??
      (mode === "dark"
        ? semanticTokens.dark.warning
        : semanticTokens.light.warning),
    "--color-danger":
      resolved.colors.danger ??
      (mode === "dark"
        ? semanticTokens.dark.danger
        : semanticTokens.light.danger),
    "--color-on-danger":
      mode === "dark"
        ? semanticTokens.dark.onDanger
        : semanticTokens.light.onDanger,
    "--control-sm": semanticTokens.shared.controlSm,
    "--control-md": semanticTokens.shared.controlMd,
    "--control-lg": semanticTokens.shared.controlLg,
    "--duration-fast": semanticTokens.shared.durationFast,
    "--duration-base": semanticTokens.shared.durationBase,
    "--ease-out": semanticTokens.shared.easeOut,
    "--z-sticky": semanticTokens.shared.zSticky,
    "--z-dropdown": semanticTokens.shared.zDropdown,
    "--z-overlay": semanticTokens.shared.zOverlay,
    "--z-modal": semanticTokens.shared.zModal,
    "--z-toast": semanticTokens.shared.zToast,
    "--agency-focus-ring-color":
      mode === "dark" ? semanticTokens.dark.focus : semanticTokens.light.focus,
    "--agency-focus-ring-width": "2px",
    "--agency-focus-ring-offset": "2px",
    // Deprecated aliases (0.x compatibility window)
    "--agency-color-primary": shellSurfaces.accent,
    "--agency-color-on-primary": shellSurfaces.onAccent,
    "--agency-color-accent": shellSurfaces.highlight,
    "--agency-color-on-accent": shellSurfaces.onHighlight,
    "--agency-color-secondary": shellSurfaces.secondary,
    "--agency-color-on-secondary": shellSurfaces.onSecondary,
    "--agency-color-background": shellSurfaces.canvas,
    "--agency-color-surface": shellSurfaces.card,
    "--agency-color-text": shellSurfaces.text,
    "--agency-color-muted": shellSurfaces.muted,
    "--agency-color-border": shellSurfaces.border,
    "--agency-font-family": resolved.typography.fontFamily,
    "--agency-font-heading-family":
      resolved.typography.headingFamily ?? resolved.typography.fontFamily,
    "--mds-font-sans": resolved.typography.fontFamily,
    "--mds-font-display":
      resolved.typography.headingFamily ?? resolved.typography.fontFamily,
    "--agency-radius-sm": resolved.radius.sm,
    "--agency-radius-md": resolved.radius.md,
    "--agency-radius-lg": resolved.radius.lg,
    "--agency-radius-pill": resolved.radius.pill,
  };

  for (const [key, value] of Object.entries(resolved.spacing ?? {})) {
    variables[`--agency-space-${key}`] =
      typeof value === "number" ? `${value}px` : value;
  }
  for (const [key, value] of Object.entries(resolved.shadows ?? {})) {
    variables[`--agency-shadow-${key}`] = shadowToCss(value);
  }
  for (const [name, value] of Object.entries(resolved.components ?? {})) {
    for (const [key, token] of Object.entries(value ?? {})) {
      const cssKey = key.replace(
        /[A-Z]/g,
        (letter) => `-${letter.toLowerCase()}`,
      );
      variables[`--agency-${name}-${cssKey}`] = String(token);
    }
  }
  // All styles (including modern/Mehbub) own geometry via CSS presets.
  for (const name of Object.keys(variables)) {
    if (GEOMETRY_VARIABLE.test(name)) delete variables[name];
  }
  return variables;
}
