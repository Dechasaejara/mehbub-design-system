import type { AgencyTheme } from "@dechasaejara/themes";

export const EgmsTheme: AgencyTheme = {
  name: "EGMS",
  colors: {
    primary: "#016BC4",
    onPrimary: "#FFFFFF",
    background: "#FFFFFF",
    surface: "#F4F8FC",
    text: "#1A2E3D",
    muted: "#5C6B78",
    border: "#C8D4DE",
    danger: "#DC2626",
    success: "#16A34A",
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
      primary: "#4894D5",
      onPrimary: "#FFFFFF",
      background: "#0C0D10",
      surface: "#1A1C21",
      text: "#E8ECF0",
      muted: "#9AA5B3",
      border: "#3A424C",
      danger: "#F87171",
      success: "#4ADE80",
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
      color: "#122018",
      offsetX: 0,
      offsetY: 1,
      blur: 3,
      spread: 0,
      opacity: 0.04,
    },
    md: {
      color: "#122018",
      offsetX: 0,
      offsetY: 5,
      blur: 16,
      spread: 0,
      opacity: 0.035,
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
};
