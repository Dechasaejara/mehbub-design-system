"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import {
  Avatar,
  Button,
  Combobox,
  Select,
  Switch,
} from "@dechasaejara/react";
import { DESIGN_STYLES, type DesignStyle } from "@dechasaejara/themes";
import { getDashboardCatalog } from "../../lib/catalog";
import { useDashboardTheme } from "../../lib/dashboard-theme-context";

const STYLE_LABELS: Record<DesignStyle, string> = {
  modern: "Modern",
  minimalist: "Minimalist",
  flat: "Flat",
  glassmorphism: "Glassmorphism",
  neumorphism: "Neumorphism",
  neobrutalism: "Neobrutalism",
  bento: "Bento",
};

const STYLE_OPTIONS = DESIGN_STYLES.map((style) => ({
  value: style,
  label: STYLE_LABELS[style],
}));

export function TopbarSearch() {
  const router = useRouter();
  const options = useMemo(
    () =>
      getDashboardCatalog().components.map((component) => ({
        value: component.slug,
        label: component.name,
        description: component.categoryLabel,
      })),
    [],
  );

  return (
    <div className="topbar-search">
      <Combobox
        size="sm"
        placeholder="Search components..."
        searchPlaceholder="Filter components..."
        options={options}
        onValueChange={(slug) => {
          if (slug) router.push(`/components/${slug}`);
        }}
      />
    </div>
  );
}

export function DesignStyleSelect() {
  const { designStyle, setDesignStyle } = useDashboardTheme();

  return (
    <div className="topbar-style">
      <Select
        size="sm"
        value={designStyle}
        options={STYLE_OPTIONS}
        onValueChange={(next) => setDesignStyle(next as DesignStyle)}
      />
    </div>
  );
}

export function ModeToggle() {
  const { mode, setMode } = useDashboardTheme();
  const isDark = mode === "dark";

  return (
    <Switch
      size="sm"
      label={isDark ? "Dark" : "Light"}
      checked={isDark}
      onCheckedChange={(checked) => setMode(checked ? "dark" : "light")}
    />
  );
}

export function TopbarTokensAction() {
  const { downloadTokensZip } = useDashboardTheme();
  return (
    <Button size="sm" variant="secondary" onClick={downloadTokensZip}>
      Design tokens ↓
    </Button>
  );
}

export function TopbarAvatar() {
  return <Avatar name="Decha" size="sm" />;
}
