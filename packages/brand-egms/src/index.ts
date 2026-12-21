import type { AgencyTheme } from "@dechasaejara/themes";

/**
 * Ministry of Revenues / EGMS palette from the circular seal logo:
 * cerulean ring `#1D83D4`, gold emblem `#FFB800`, silver `#BAC2CC`.
 */
export const EgmsTheme: AgencyTheme = {
  name: "EGMS",
  colors: {
    primary: "#1D83D4",
    onPrimary: "#FFFFFF",
    accent: "#FFB800",
    onAccent: "#1A1400",
    secondary: "#BAC2CC",
    onSecondary: "#12324A",
    background: "#F3F8FC",
    surface: "#FFFFFF",
    text: "#12324A",
    muted: "#5B7388",
    border: "#C9D7E4",
    danger: "#C62828",
    success: "#2E7D32",
    warning: "#D97706",
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    headingFamily: "Inter, system-ui, sans-serif",
  },
  radius: {
    sm: "4px",
    md: "8px",
    lg: "8px",
    pill: "9999px",
  },
  modes: {
    dark: {
      primary: "#4BA3E6",
      onPrimary: "#062033",
      accent: "#FFC933",
      onAccent: "#1A1400",
      secondary: "#8A95A3",
      onSecondary: "#E8F2FA",
      background: "#07131F",
      surface: "#0F2133",
      text: "#E8F2FA",
      muted: "#8FA8BD",
      border: "#243B52",
      danger: "#F87171",
      success: "#4ADE80",
      warning: "#FBBF24",
    },
  },
  spacing: {
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "6": "24px",
    "8": "32px",
  },
  shadows: {
    sm: {
      color: "#12324A",
      offsetX: 0,
      offsetY: 1,
      blur: 3,
      spread: 0,
      opacity: 0.06,
    },
    md: {
      color: "#12324A",
      offsetX: 0,
      offsetY: 6,
      blur: 18,
      spread: 0,
      opacity: 0.1,
    },
  },
  components: {
    button: {
      radius: "8px",
      paddingX: "18px",
      paddingY: "10px",
      fontWeight: 600,
    },
    card: {
      radius: "8px",
      padding: "16px",
    },
    input: {
      radius: "8px",
      paddingX: "12px",
      paddingY: "10px",
    },
  },
  assets: {},
};
