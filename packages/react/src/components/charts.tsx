"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type ChartTone = "primary" | "success" | "warning" | "danger" | "neutral";

export type ChartDatum = {
  label: string;
  value: number;
  tone?: ChartTone;
  color?: string;
};

const TONE_COLOR: Record<ChartTone, string> = {
  primary: "var(--accent-primary, var(--agency-color-primary))",
  success: "var(--agency-color-success)",
  warning: "var(--agency-color-warning)",
  danger: "var(--agency-color-danger)",
  neutral: "var(--text-muted, var(--agency-color-muted))",
};

const PALETTE_FALLBACK = [
  "var(--accent-primary, var(--agency-color-primary))",
  "color-mix(in srgb, var(--accent-primary, var(--agency-color-primary)) 72%, var(--agency-color-success))",
  "var(--agency-color-success)",
  "var(--agency-color-warning)",
  "color-mix(in srgb, var(--accent-primary, var(--agency-color-primary)) 60%, var(--text-primary))",
  "var(--text-muted, var(--agency-color-muted))",
];

function resolveColor(datum: ChartDatum, index: number): string {
  if (datum.color) return datum.color;
  if (datum.tone) return TONE_COLOR[datum.tone];
  return PALETTE_FALLBACK[index % PALETTE_FALLBACK.length];
}

export type BarChartProps = {
  data: ChartDatum[];
  ariaLabel?: string;
  height?: number;
  showValues?: boolean;
  orientation?: "vertical" | "horizontal";
  className?: string;
};

export function BarChart({
  data,
  ariaLabel = "Bar chart",
  height = 180,
  showValues = true,
  orientation = "vertical",
  className,
}: BarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value));

  if (orientation === "horizontal") {
    return (
      <div
        className={cx("agency-chart agency-bar-chart--horizontal", className)}
        role="img"
        aria-label={ariaLabel}
      >
        {data.map((datum, idx) => {
          const pct = Math.max(2, Math.round((datum.value / max) * 100));
          return (
            <div key={datum.label} className="agency-bar-h-row">
              <div className="agency-bar-h-meta">
                <span className="agency-bar-label">{datum.label}</span>
                {showValues ? (
                  <strong className="agency-bar-value">{datum.value}</strong>
                ) : null}
              </div>
              <div className="agency-bar-h-track">
                <div
                  className="agency-bar-h-fill"
                  style={{
                    width: `${pct}%`,
                    background: resolveColor(datum, idx),
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cx("agency-chart agency-bar-chart", className)}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="agency-bar-plot" style={{ height }}>
        {data.map((datum, idx) => {
          const pct = Math.max(6, Math.round((datum.value / max) * 100));
          return (
            <div key={datum.label} className="agency-bar-col">
              {showValues ? (
                <span className="agency-bar-value">{datum.value}</span>
              ) : null}
              <div className="agency-bar-track">
                <div
                  className="agency-bar-fill"
                  style={{
                    height: `${pct}%`,
                    background: resolveColor(datum, idx),
                  }}
                  title={`${datum.label}: ${datum.value}`}
                />
              </div>
              <span className="agency-bar-label">{datum.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export type DonutChartProps = {
  data: ChartDatum[];
  ariaLabel?: string;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: React.ReactNode;
  showLegend?: boolean;
  className?: string;
};

export function DonutChart({
  data,
  ariaLabel = "Donut chart",
  size = 156,
  thickness = 20,
  centerLabel,
  centerValue,
  showLegend = true,
  className,
}: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0);
  const safeTotal = total || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;
  const segments = data.map((datum, idx) => {
    const fraction = Math.max(0, datum.value) / safeTotal;
    const dash = fraction * circumference;
    const offset = -cumulative * circumference;
    cumulative += fraction;
    return {
      datum,
      color: resolveColor(datum, idx),
      dash,
      offset,
      pct: Math.round(fraction * 100),
    };
  });

  return (
    <div
      className={cx("agency-chart agency-donut-chart", className)}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="agency-donut-ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--agency-color-border)"
            strokeWidth={thickness}
          />
          {segments.map((seg) => (
            <circle
              key={seg.datum.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={thickness}
              strokeDasharray={`${seg.dash} ${circumference}`}
              strokeDashoffset={seg.offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              className="agency-donut-segment"
            >
              <title>{`${seg.datum.label}: ${seg.datum.value} (${seg.pct}%)`}</title>
            </circle>
          ))}
        </svg>
        <div className="agency-donut-center">
          <strong className="agency-donut-total">
            {centerValue ?? total}
          </strong>
          {centerLabel ? (
            <span className="agency-donut-sub">{centerLabel}</span>
          ) : null}
        </div>
      </div>

      {showLegend ? (
        <ul className="agency-chart-legend">
          {segments.map((seg) => (
            <li key={seg.datum.label} className="agency-chart-legend-item">
              <span
                className="agency-chart-swatch"
                style={{ background: seg.color }}
              />
              <span className="agency-chart-legend-label">
                {seg.datum.label}
              </span>
              <strong className="agency-chart-legend-value">
                {seg.datum.value} ({seg.pct}%)
              </strong>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export type SparklineProps = {
  values: number[];
  labels?: string[];
  ariaLabel?: string;
  height?: number;
  tone?: ChartTone;
  filled?: boolean;
  className?: string;
};

export function Sparkline({
  values,
  labels,
  ariaLabel = "Trend sparkline",
  height = 72,
  tone = "primary",
  filled = true,
  className,
}: SparklineProps) {
  const safeValues = values.length > 0 ? values : [0];
  const width = 260;
  const padY = 8;
  const min = Math.min(...safeValues);
  const max = Math.max(...safeValues);
  const span = max - min || 1;
  const stepX =
    safeValues.length > 1 ? width / (safeValues.length - 1) : width;

  const points = safeValues.map((val, i) => {
    const x = i * stepX;
    const y = padY + (1 - (val - min) / span) * (height - padY * 2);
    return { x, y, val };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const stroke = TONE_COLOR[tone];

  return (
    <div
      className={cx("agency-chart agency-sparkline", className)}
      role="img"
      aria-label={ariaLabel}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="agency-sparkline-svg"
        style={{ height }}
      >
        {filled ? (
          <path
            d={areaPath}
            fill={stroke}
            fillOpacity={0.14}
            className="agency-sparkline-area"
          />
        ) : null}
        <path
          d={linePath}
          fill="none"
          stroke={stroke}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((p, idx) => (
          <circle
            key={idx}
            cx={p.x}
            cy={p.y}
            r={idx === points.length - 1 ? 3.5 : 2}
            fill={stroke}
          >
            <title>
              {labels?.[idx] != null
                ? `${labels[idx]}: ${p.val}`
                : String(p.val)}
            </title>
          </circle>
        ))}
      </svg>
      {labels && labels.length > 0 ? (
        <div className="agency-sparkline-labels">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
