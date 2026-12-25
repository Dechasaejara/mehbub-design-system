export {
  contrastRatio,
  meetsContrastRequirement,
  parseHexColor,
  relativeLuminance,
  validateContrastPairs,
  type ContrastPair,
} from "./contrast.js";

/** Legacy nested primitive palette used by themes and components. */
export const primitiveTokens = {
  color: {
    white: "#FFFFFF",
    black: "#111111",
    slate950: "#0B1220",
    slate900: "#111827",
    slate700: "#334155",
    slate500: "#64748B",
    slate400: "#5C6D84",
    slate200: "#E2E8F0",
    slate100: "#F1F5F9",
    blue600: "#2563EB",
    green600: "#16A34A",
    green700: "#13734A",
    amber600: "#D97706",
    amber700: "#9A6400",
    amber800: "#8A5300",
    red600: "#DC2626",
    red700: "#B4232F",
  },
  spacing: {
    0: "0px",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
    10: "40px",
    12: "48px",
    16: "64px",
  },
  radius: {
    none: "0px",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  typography: {
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    fontSize: {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "24px",
      "2xl": "32px",
      "3xl": "40px",
    },
  },
} as const;

export type PrimitiveTokens = typeof primitiveTokens;

/**
 * Light and Dark semantic tokens inspired by Mehbub admin shell hierarchy:
 * shared elevated surfaces for sidebar/topbar/cards, soft canvas, purple accent.
 */
export const semanticTokens = {
  light: {
    surfaceCanvas: "#f3f3f9",
    surfaceSidebar: "#ffffff",
    surfaceTopbar: "#ffffff",
    surfaceCard: "#ffffff",
    textPrimary: "#1a2638",
    textMuted: "#4f6078",
    borderSubtle: "#d5d8e6",
    borderControl: "#5c6d84",
    accentPrimary: "#5e2dd8",
    accentPrimaryHover: "#4c22b8",
    accentPrimarySubtle: "#ece6fb",
    focus: "#9a6400",
    highlight: "#ffd66b",
    success: "#13734a",
    warning: "#8a5300",
    danger: "#b4232f",
    onDanger: "#ffffff",
    surfaceSunken: "#e8e8f2",
    shadowCard:
      "0 0.125rem 0.25rem rgba(26, 38, 56, 0.04), 0 0.5rem 1rem rgba(26, 38, 56, 0.05)",
    shadowTopbar: "0 0.125rem 0.25rem rgba(26, 38, 56, 0.04)",
  },
  dark: {
    surfaceCanvas: "#22223d",
    surfaceSidebar: "#30304d",
    surfaceTopbar: "#30304d",
    surfaceCard: "#30304d",
    textPrimary: "#e0e4f0",
    textMuted: "#b4bdd0",
    borderSubtle: "#4a4a68",
    borderControl: "#9aa3b8",
    accentPrimary: "#a78bfa",
    accentPrimaryHover: "#c4b5fd",
    accentPrimarySubtle: "#3a3358",
    focus: "#ffd66b",
    highlight: "#6b4e00",
    success: "#5fd3a0",
    warning: "#f2b84b",
    danger: "#ff8a91",
    onDanger: "#3a070b",
    surfaceSunken: "#1a1a30",
    shadowCard:
      "0 0.125rem 0.25rem rgba(0, 0, 0, 0.2), 0 0.5rem 1.25rem rgba(0, 0, 0, 0.28)",
    shadowTopbar: "0 0.125rem 0.25rem rgba(0, 0, 0, 0.22)",
  },
  shared: {
    glassBlur: "12px",
    controlSm: "2rem",
    controlMd: "2.5rem",
    controlLg: "3rem",
    durationFast: "120ms",
    durationBase: "200ms",
    easeOut: "cubic-bezier(.2,.8,.2,1)",
    zSticky: "10",
    zDropdown: "20",
    zOverlay: "30",
    zModal: "40",
    zToast: "50",
    textMicroLabel: {
      fontSize: "11px",
      letterSpacing: "0.08em",
      fontWeight: "600",
      textTransform: "uppercase",
      shorthand: "600 11px/1.2 Inter, ui-sans-serif, system-ui, sans-serif",
    },
  },
} as const;

export type SemanticTokens = typeof semanticTokens;

// Node-oriented DTCG helpers are available from the resolve module for scripts.
export type {
  DtcgLeaf,
  ResolveResult,
  ResolvedToken,
  TokenTier,
} from "./resolve.js";
