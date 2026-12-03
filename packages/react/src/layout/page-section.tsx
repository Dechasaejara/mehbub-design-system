import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Card } from "../components/card.js";
import { SectionTitle } from "./typography.js";

export function PageSection({
  title,
  icon,
  children,
  className,
  actions,
  pad = true,
}: {
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
  pad?: boolean;
}) {
  return (
    <Card
      className={cx(
        "agency-page-section",
        pad && "agency-page-section--padded",
        className,
      )}
    >
      {title || icon || actions ? (
        <div className="agency-page-section-head">
          <div className="agency-page-section-heading">
            {icon ? (
              <span className="agency-page-section-icon" aria-hidden>
                {icon}
              </span>
            ) : null}
            {title ? <SectionTitle>{title}</SectionTitle> : null}
          </div>
          {actions ? (
            <div className="agency-page-section-actions">{actions}</div>
          ) : null}
        </div>
      ) : null}
      <div className="agency-page-section-body">{children}</div>
    </Card>
  );
}

export function PageStatGrid({ children }: { children: ReactNode }) {
  return <div className="agency-page-stat-grid">{children}</div>;
}

export function PageStat({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="agency-page-stat">
      <p className="agency-caption-text">{label}</p>
      <p className="agency-page-stat-value">{value}</p>
    </div>
  );
}
