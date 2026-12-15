import { primitiveTokens } from "@dechasaejara/tokens";

export type ColorTokens = {
  primary: string;
  onPrimary: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  danger?: string;
  success?: string;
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
    primary: primitiveTokens.color.blue600,
    onPrimary: primitiveTokens.color.white,
    background: primitiveTokens.color.white,
    surface: "#F8FAFC",
    text: "#0F172A",
    muted: primitiveTokens.color.slate500,
    border: primitiveTokens.color.slate200,
    danger: primitiveTokens.color.red600,
    success: primitiveTokens.color.green600,
  },
  modes: {
    dark: {
      primary: "#60A5FA",
      onPrimary: "#090D16",
      background: "#090D16",
      surface: "#111827",
      text: "#F8FAFC",
      muted: "#94A3B8",
      border: "#1F2937",
      danger: "#F87171",
      success: "#4ADE80",
    },
  },
  typography: { fontFamily: primitiveTokens.typography.fontFamily },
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
  return extendTheme(defaultTheme, partial);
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

export function resolveTheme(
  theme: AgencyTheme,
  mode: ThemeMode = "light",
): AgencyTheme {
  const modeColors = mode === "dark" ? (defaultTheme.modes?.dark ?? {}) : {};
  const brandMode = mode === "dark" ? theme.modes?.dark : undefined;
  return {
    ...defaultTheme,
    ...theme,
    colors: {
      ...defaultTheme.colors,
      ...theme.colors,
      ...modeColors,
      ...brandMode,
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
 * Brand themes control palette and typography only. `modern` keeps the brand's
 * geometry; every other style owns geometry via its CSS preset file.
 */
export const DESIGN_STYLES = [
  "modern",
  "minimalist",
  "flat",
  "glassmorphism",
  "neumorphism",
  "neobrutalism",
  "bento",
] as const;
export type DesignStyle = (typeof DESIGN_STYLES)[number];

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
  const variables: Record<string, string> = {
    // Semantic (preferred)
    "--agency-color-bg-background": resolved.colors.background,
    "--agency-color-bg-surface": resolved.colors.surface,
    "--agency-color-text-primary": resolved.colors.text,
    "--agency-color-text-muted": resolved.colors.muted,
    "--agency-color-border-default": resolved.colors.border,
    "--agency-color-action-primary": resolved.colors.primary,
    "--agency-color-action-on-primary": resolved.colors.onPrimary,
    "--agency-color-danger": resolved.colors.danger ?? "#DC2626",
    "--agency-color-success": resolved.colors.success ?? "#16A34A",
    // Deprecated aliases (0.x compatibility window)
    "--agency-color-primary": resolved.colors.primary,
    "--agency-color-on-primary": resolved.colors.onPrimary,
    "--agency-color-background": resolved.colors.background,
    "--agency-color-surface": resolved.colors.surface,
    "--agency-color-text": resolved.colors.text,
    "--agency-color-muted": resolved.colors.muted,
    "--agency-color-border": resolved.colors.border,
    "--agency-font-family": resolved.typography.fontFamily,
    "--agency-font-heading-family":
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
  const designStyle = options.designStyle ?? "modern";
  if (designStyle !== "modern") {
    for (const name of Object.keys(variables)) {
      if (GEOMETRY_VARIABLE.test(name)) delete variables[name];
    }
  }
  return variables;
}
