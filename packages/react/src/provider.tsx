"use client";

import React, { createContext, useContext, useMemo } from "react";
import { cx } from "@dechasaejara/utils";
import {
  defaultTheme,
  normalizeDesignStyle,
  resolveTheme,
  themeToCssVariables,
  type AgencyTheme,
  type DesignStyle,
  type ThemeMode,
} from "@dechasaejara/themes";

const ThemeContext = createContext<AgencyTheme>(defaultTheme);

export function AgencyProvider({
  theme = defaultTheme,
  mode = "light",
  designStyle = "modern",
  style,
  className,
  children,
}: {
  theme?: AgencyTheme;
  mode?: ThemeMode;
  designStyle?: DesignStyle;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}) {
  const resolvedStyle = normalizeDesignStyle(designStyle);
  const resolvedTheme = useMemo(() => resolveTheme(theme, mode), [theme, mode]);
  const variables = useMemo(
    () => themeToCssVariables(theme, mode, { designStyle: resolvedStyle }),
    [theme, mode, resolvedStyle],
  );
  return (
    <ThemeContext.Provider value={resolvedTheme}>
      <div
        className={cx("agency-root", className)}
        data-theme={mode}
        data-color-mode={mode}
        data-design-style={resolvedStyle}
        style={{ ...variables, ...style } as React.CSSProperties}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useAgencyTheme() {
  return useContext(ThemeContext);
}
