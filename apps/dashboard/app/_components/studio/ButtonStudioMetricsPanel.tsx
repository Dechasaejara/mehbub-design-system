"use client";

import {
  BUTTON_METRIC_CONTROLS,
  formatMetricValue,
  type ButtonStudioMetrics,
} from "../../../lib/button-studio-metrics";

const GROUPS = [
  { id: "spacing", label: "Spacing" },
  { id: "surface", label: "Surface" },
  { id: "type", label: "Typography" },
  { id: "shadow", label: "Shadow" },
] as const;

export function ButtonStudioMetricsPanel({
  metrics,
  onChange,
  onReset,
}: {
  metrics: ButtonStudioMetrics;
  onChange: <K extends keyof ButtonStudioMetrics>(
    key: K,
    value: ButtonStudioMetrics[K],
  ) => void;
  onReset: () => void;
}) {
  return (
    <div className="studio-metrics">
      <div className="studio-metrics-head">
        <div>
          <p className="studio-metrics-kicker">Design tokens</p>
          <p className="studio-metrics-note">
            Sliders override the live stage. Export tokens when the feel is
            right.
          </p>
        </div>
        <button type="button" className="studio-copy-btn" onClick={onReset}>
          Reset
        </button>
      </div>

      {GROUPS.map((group) => {
        const controls = BUTTON_METRIC_CONTROLS.filter(
          (c) => c.group === group.id,
        );
        return (
          <fieldset
            key={group.id}
            className="studio-fieldset studio-metrics-group"
          >
            <legend>{group.label}</legend>
            <div className="studio-slider-stack">
              {controls.map((control) => {
                const value = metrics[control.key];
                const display = formatMetricValue(control.key, value);
                const inputId = `button-metric-${control.key}`;
                return (
                  <div key={control.key} className="studio-slider">
                    <div className="studio-slider-top">
                      <label htmlFor={inputId}>{control.label}</label>
                      <span className="studio-slider-value">
                        {display}
                        {control.unit}
                      </span>
                    </div>
                    <input
                      id={inputId}
                      type="range"
                      min={control.min}
                      max={control.max}
                      step={control.step}
                      value={value}
                      aria-valuetext={`${display}${control.unit}`}
                      onChange={(e) =>
                        onChange(control.key, Number(e.target.value) as never)
                      }
                    />
                  </div>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
