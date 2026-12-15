import type { ReactNode } from "react";
import "@dechasaejara/react/styles.css";
import "@dechasaejara/react/styles/presets/minimalist.css";
import "@dechasaejara/react/styles/presets/flat.css";
import "@dechasaejara/react/styles/presets/glassmorphism.css";
import "@dechasaejara/react/styles/presets/neumorphism.css";
import "@dechasaejara/react/styles/presets/neobrutalism.css";
import "@dechasaejara/react/styles/presets/bento.css";
import "./dashboard.css";
import { DashboardThemeProvider } from "../lib/dashboard-theme-context";

export const metadata = {
  title: "Agency Design Platform",
  description: "Internal multi-brand design system dashboard",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ margin: 0, fontFamily: "Inter, system-ui, sans-serif" }}>
        <DashboardThemeProvider>{children}</DashboardThemeProvider>
      </body>
    </html>
  );
}
