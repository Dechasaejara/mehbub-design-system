import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { SectionTitle, CaptionText } from "../layout/typography.js";

export function DetailLayout({
  main,
  aside,
  tabs,
  className,
}: {
  main: ReactNode;
  aside?: ReactNode;
  tabs?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("agency-admin-detail", className)}>
      {tabs ? <div className="agency-admin-detail-tabs">{tabs}</div> : null}
      <div className="agency-admin-detail-body">
        <div className="agency-admin-detail-main">
          <div className="agency-admin-detail-stage">{main}</div>
        </div>
        {aside ? (
          <aside className="agency-admin-detail-aside">{aside}</aside>
        ) : null}
      </div>
    </div>
  );
}

export function DetailSummary({ children }: { children: ReactNode }) {
  return <dl className="agency-admin-detail-summary">{children}</dl>;
}

export function DetailMeta({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="agency-admin-detail-meta">
      <dt className="agency-admin-detail-meta-label">{label}</dt>
      <dd className="agency-admin-detail-meta-value">
        {typeof value === "string" || typeof value === "number" ? (
          <span className="agency-admin-detail-value-pill">{value}</span>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function DetailPanel({
  id,
  title,
  description,
  icon,
  children,
  actions,
  className,
  tone = "main",
}: {
  id?: string;
  title?: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
  tone?: "main" | "aside";
}) {
  const hasHead = Boolean(title || description || icon || actions);
  return (
    <section
      id={id}
      className={cx(
        "agency-admin-detail-panel",
        tone === "aside" && "agency-admin-detail-panel--aside",
        className,
      )}
    >
      {hasHead ? (
        <div className="agency-admin-detail-panel-head">
          <div className="agency-admin-detail-panel-heading">
            {icon ? (
              <span className="agency-admin-detail-panel-icon" aria-hidden>
                {icon}
              </span>
            ) : null}
            <div>
              {title ? <SectionTitle>{title}</SectionTitle> : null}
              {description ? (
                <CaptionText className="agency-admin-detail-panel-desc">
                  {description}
                </CaptionText>
              ) : null}
            </div>
          </div>
          {actions ? (
            <div className="agency-admin-detail-panel-actions">{actions}</div>
          ) : null}
        </div>
      ) : null}
      <div className="agency-admin-detail-panel-body">{children}</div>
    </section>
  );
}
