"use client";

import { Children, type ReactNode } from "react";
import { NavIcon } from "../shell/NavIcon.js";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";
import { AdminStatusBadge } from "./status-badge.js";

export type DetailLifecycleStep = {
  id: string;
  label: string;
  at?: string | null;
};

export type DetailLifecyclePanelProps = {
  locale?: string;
  title: string;
  description?: string;
  steps?: DetailLifecycleStep[];
  status?: string | null;
  statusMessage?: ReactNode;
  emptyMessage?: ReactNode;
  children?: ReactNode;
};

function visibleChildren(children: ReactNode) {
  return Children.toArray(children).filter((child) => {
    if (child === null || child === undefined) return false;
    if (typeof child === "boolean") return false;
    return true;
  });
}

function formatStepTime(value: string, locale?: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function DetailLifecyclePanel({
  locale,
  title,
  description,
  steps,
  status,
  statusMessage,
  emptyMessage,
  children,
}: DetailLifecyclePanelProps) {
  const intl = useAgencyIntl();
  const actions = visibleChildren(children);
  const timeline = (steps ?? []).filter((step) => Boolean(step.at));
  const resolvedLocale = locale ?? intl.locale;

  return (
    <aside className="ds-detail-lifecycle">
      <span className="ds-detail-lifecycle-gold-tab" aria-hidden />
      <div className="ds-detail-lifecycle-head">
        <span className="ds-detail-lifecycle-icon" aria-hidden>
          <NavIcon name="refresh" />
        </span>
        <div className="ds-detail-lifecycle-heading">
          <h2 className="ds-detail-lifecycle-title">{title}</h2>
          {description ? (
            <p className="ds-detail-lifecycle-desc">{description}</p>
          ) : null}
        </div>
      </div>

      {timeline.length > 0 ? (
        <ol className="ds-detail-lifecycle-timeline">
          {timeline.map((step, index) => (
            <li
              key={step.id}
              className="ds-detail-lifecycle-step"
              data-last={index === timeline.length - 1 ? "true" : "false"}
            >
              <span className="ds-detail-lifecycle-node" aria-hidden>
                <NavIcon name="check" />
              </span>
              <div className="ds-detail-lifecycle-step-copy">
                <p className="ds-detail-lifecycle-step-title">{step.label}</p>
                {step.at ? (
                  <p className="ds-detail-lifecycle-step-time">
                    {formatStepTime(step.at, resolvedLocale)}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      ) : null}

      {status || statusMessage ? (
        <div className="ds-detail-lifecycle-status">
          <span className="ds-detail-lifecycle-status-icon" aria-hidden>
            <NavIcon name="shield" />
          </span>
          <div className="ds-detail-lifecycle-status-copy">
            {statusMessage ? (
              <p className="ds-detail-lifecycle-status-text">{statusMessage}</p>
            ) : status ? (
              <AdminStatusBadge status={status} />
            ) : null}
          </div>
        </div>
      ) : null}

      {actions.length > 0 ? (
        <div className="ds-detail-lifecycle-actions">{actions}</div>
      ) : actions.length === 0 && timeline.length === 0 && !status ? (
        <p className="detail-empty">
          {emptyMessage ?? intl.t("admin.noLifecycleActions")}
        </p>
      ) : null}
    </aside>
  );
}
