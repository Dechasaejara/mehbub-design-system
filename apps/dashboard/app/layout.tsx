import type { ReactNode } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import "@dechasaejara/react/styles.css";
import "@dechasaejara/react/styles/presets/shell-chrome.css";
import "@dechasaejara/react/styles/presets/modern.css";
import "@dechasaejara/react/styles/presets/minimalist.css";
import "@dechasaejara/react/styles/presets/flat.css";
import "@dechasaejara/react/styles/presets/glassmorphism.css";
import "@dechasaejara/react/styles/presets/neumorphism.css";
import "@dechasaejara/react/styles/presets/neobrutalism.css";
import "@dechasaejara/react/styles/presets/bento.css";
import "./dashboard.css";
import { NavigationPendingProvider } from "./_components/NavigationLoading";
import { DashboardThemeProvider } from "../lib/dashboard-theme-context";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Agency Design Platform",
  description: "Internal multi-brand design system dashboard",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-design-style="modern"
      className={ibmPlexSans.className}
      suppressHydrationWarning
    >
      <body style={{ margin: 0 }}>
        <DashboardThemeProvider>
          <NavigationPendingProvider>{children}</NavigationPendingProvider>
        </DashboardThemeProvider>
      </body>
    </html>
  );
}
