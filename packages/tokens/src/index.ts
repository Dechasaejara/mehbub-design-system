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
    slate200: "#E2E8F0",
    slate100: "#F1F5F9",
    blue600: "#2563EB",
    green600: "#16A34A",
    amber600: "#D97706",
    red600: "#DC2626",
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
    fontSize: { sm: "14px", md: "16px", lg: "18px", xl: "24px", "2xl": "32px" },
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
    textMuted: "#61748f",
    borderSubtle: "#eff2ff",
    accentPrimary: "#5e2dd8",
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
    textMuted: "#9aa0b8",
    borderSubtle: "#3f3f5a",
    accentPrimary: "#a78bfa",
    shadowCard:
      "0 0.125rem 0.25rem rgba(0, 0, 0, 0.2), 0 0.5rem 1.25rem rgba(0, 0, 0, 0.28)",
    shadowTopbar: "0 0.125rem 0.25rem rgba(0, 0, 0, 0.22)",
  },
  shared: {
    glassBlur: "12px",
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
