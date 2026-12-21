"use client";

import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Card } from "../components/card.js";
import { Sparkline } from "../components/charts.js";
import { Tag, type TagTone } from "../components/tag.js";
import { CaptionText } from "../layout/typography.js";

export type KpiWidgetTone = "primary" | "success" | "warning" | "danger";
export type KpiWidgetTrend = "up" | "down" | "neutral";

export type KpiWidgetProps = {
  label: string;
  value: ReactNode;
  change?: ReactNode;
  trend?: KpiWidgetTrend;
  icon?: ReactNode;
  tone?: KpiWidgetTone;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  sparkline?: number[];
  className?: string;
  "aria-label"?: string;
};

const TREND_TAG_TONE: Record<KpiWidgetTrend, TagTone> = {
  up: "green",
  down: "amber",
  neutral: "neutral",
};

export function KpiWidget({
  label,
  value,
  change,
  trend = "neutral",
  icon,
  tone = "primary",
  interactive = false,
  selected = false,
  onClick,
  sparkline,
  className,
  "aria-label": ariaLabel,
}: KpiWidgetProps) {
  const clickable = Boolean(onClick) || interactive;
  return (
    <Card
      variant="outlined"
      padding="md"
      interactive={clickable}
      className={cx(
        "agency-kpi-widget",
        selected && "agency-kpi-widget--selected",
        className,
      )}
      data-tone={tone}
      data-selected={selected || undefined}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={ariaLabel ?? (typeof label === "string" ? label : undefined)}
      aria-pressed={clickable ? selected : undefined}
      onClick={clickable ? onClick : undefined}
      onKeyDown={
        clickable
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
    >
      <div className="agency-kpi-widget-row">
        <div className="agency-kpi-widget-copy">
          <CaptionText className="agency-kpi-widget-label">{label}</CaptionText>
          <p className="agency-kpi-widget-value">{value}</p>
          {change != null && change !== "" ? (
            <Tag size="sm" tone={TREND_TAG_TONE[trend]}>
              {change}
            </Tag>
          ) : null}
        </div>
        {icon ? (
          <span
            className={cx(
              "agency-kpi-widget-icon",
              `agency-kpi-widget-icon--${tone}`,
            )}
            aria-hidden
          >
            {icon}
          </span>
        ) : null}
      </div>
      {sparkline && sparkline.length > 1 ? (
        <div className="agency-kpi-widget-spark">
          <Sparkline values={sparkline} />
        </div>
      ) : null}
    </Card>
  );
}

export type KpiWidgetGridProps = {
  children: ReactNode;
  className?: string;
};

export function KpiWidgetGrid({ children, className }: KpiWidgetGridProps) {
  return (
    <div className={cx("agency-kpi-widget-grid", className)}>{children}</div>
  );
}
