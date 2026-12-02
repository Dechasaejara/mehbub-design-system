export type ButtonStudioMetrics = {
  paddingX: number;
  paddingY: number;
  radius: number;
  borderWidth: number;
  fontSize: number;
  fontWeight: number;
  gap: number;
  minHeight: number;
  shadowY: number;
  shadowBlur: number;
  shadowSpread: number;
  shadowOpacity: number;
};

export const BUTTON_METRICS_DEFAULTS: ButtonStudioMetrics = {
  paddingX: 16,
  paddingY: 8,
  radius: 10,
  borderWidth: 1,
  fontSize: 15,
  fontWeight: 600,
  gap: 8,
  minHeight: 40,
  shadowY: 4,
  shadowBlur: 18,
  shadowSpread: 0,
  shadowOpacity: 0.16,
};

export const BUTTON_METRIC_CONTROLS: {
  key: keyof ButtonStudioMetrics;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  group: "spacing" | "surface" | "type" | "shadow";
}[] = [
  {
    key: "paddingX",
    label: "Padding X",
    min: 4,
    max: 40,
    step: 1,
    unit: "px",
    group: "spacing",
  },
  {
    key: "paddingY",
    label: "Padding Y",
    min: 2,
    max: 24,
    step: 1,
    unit: "px",
    group: "spacing",
  },
  {
    key: "gap",
    label: "Icon gap",
    min: 0,
    max: 20,
    step: 1,
    unit: "px",
    group: "spacing",
  },
  {
    key: "minHeight",
    label: "Min height",
    min: 28,
    max: 64,
    step: 1,
    unit: "px",
    group: "spacing",
  },
  {
    key: "radius",
    label: "Radius",
    min: 0,
    max: 40,
    step: 1,
    unit: "px",
    group: "surface",
  },
  {
    key: "borderWidth",
    label: "Border",
    min: 0,
    max: 4,
    step: 0.5,
    unit: "px",
    group: "surface",
  },
  {
    key: "fontSize",
    label: "Font size",
    min: 11,
    max: 20,
    step: 0.5,
    unit: "px",
    group: "type",
  },
  {
    key: "fontWeight",
    label: "Weight",
    min: 400,
    max: 800,
    step: 50,
    unit: "",
    group: "type",
  },
  {
    key: "shadowY",
    label: "Shadow Y",
    min: 0,
    max: 24,
    step: 1,
    unit: "px",
    group: "shadow",
  },
  {
    key: "shadowBlur",
    label: "Shadow blur",
    min: 0,
    max: 48,
    step: 1,
    unit: "px",
    group: "shadow",
  },
  {
    key: "shadowSpread",
    label: "Shadow spread",
    min: -8,
    max: 16,
    step: 1,
    unit: "px",
    group: "shadow",
  },
  {
    key: "shadowOpacity",
    label: "Shadow opacity",
    min: 0,
    max: 0.45,
    step: 0.01,
    unit: "",
    group: "shadow",
  },
];

export function formatMetricValue(
  key: keyof ButtonStudioMetrics,
  value: number,
): string {
  if (key === "shadowOpacity") return value.toFixed(2);
  if (key === "fontWeight") return String(Math.round(value));
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}

export function metricsToCss(metrics: ButtonStudioMetrics): string {
  const shadow = `0 ${metrics.shadowY}px ${metrics.shadowBlur}px ${metrics.shadowSpread}px rgba(15, 23, 42, ${metrics.shadowOpacity})`;
  return `.studio-style-preview .agency-button,
.studio-style-preview .agency-button.agency-button--material {
  --agency-button-padding-x: ${metrics.paddingX}px;
  --agency-button-padding-y: ${metrics.paddingY}px;
  --agency-button-radius: ${metrics.radius}px;
  --agency-button-border-width: ${metrics.borderWidth}px;
  --agency-button-font-size: ${metrics.fontSize}px;
  --agency-button-font-weight: ${metrics.fontWeight};
  --agency-button-gap: ${metrics.gap}px;
  --agency-button-min-height: ${metrics.minHeight}px;
  --agency-button-min-height-sm: ${Math.max(24, metrics.minHeight - 8)}px;
  --agency-button-min-height-md: ${metrics.minHeight}px;
  --agency-button-min-height-lg: ${metrics.minHeight + 6}px;
  --agency-button-primary-shadow: ${shadow};
  padding: ${metrics.paddingY}px ${metrics.paddingX}px;
  border-width: ${metrics.borderWidth}px;
  border-radius: ${metrics.radius}px;
  font-size: ${metrics.fontSize}px;
  font-weight: ${metrics.fontWeight};
  gap: ${metrics.gap}px;
  min-height: ${metrics.minHeight}px;
  box-shadow: ${shadow};
}

.studio-style-preview .agency-button[data-icon-only] {
  padding-inline: 0;
  width: ${metrics.minHeight}px;
}
`;
}

export function metricsToTokenSnippet(metrics: ButtonStudioMetrics): string {
  return `.agency-button {
  --agency-button-padding-x: ${metrics.paddingX}px;
  --agency-button-padding-y: ${metrics.paddingY}px;
  --agency-button-radius: ${metrics.radius}px;
  --agency-button-border-width: ${metrics.borderWidth}px;
  --agency-button-font-size: ${metrics.fontSize}px;
  --agency-button-font-weight: ${metrics.fontWeight};
  --agency-button-gap: ${metrics.gap}px;
  --agency-button-min-height: ${metrics.minHeight}px;
  --agency-button-primary-shadow: 0 ${metrics.shadowY}px ${metrics.shadowBlur}px ${metrics.shadowSpread}px rgba(15, 23, 42, ${metrics.shadowOpacity});
}
`;
}
