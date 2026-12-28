import type { ReactNode } from "react";

export type DetailTabTableCardProps = {
  id?: string;
  title: string;
  description?: string;
  recordsLabel?: string;
  tabLabel?: string;
  tabIcon?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function DetailTabTableCard({
  id,
  title,
  description,
  recordsLabel,
  tabLabel,
  tabIcon,
  actions,
  children,
}: DetailTabTableCardProps) {
  return (
    <section
      id={id}
      className="detail-panel ds-detail-table-card"
      data-tab-label={tabLabel ?? title}
      data-tab-icon={tabIcon}
    >
      <div className="ds-detail-table-card-head">
        <div className="ds-detail-table-card-heading">
          <h2 className="ds-detail-table-card-title detail-panel-title">
            {title}
          </h2>
          {description ? (
            <p className="ds-detail-table-card-desc">{description}</p>
          ) : null}
        </div>
        <div className="ds-detail-table-card-side">
          {recordsLabel ? (
            <span className="ds-detail-table-card-count">{recordsLabel}</span>
          ) : null}
          {actions}
        </div>
      </div>
      <div className="ds-detail-table-card-body detail-panel-body">
        {children}
      </div>
    </section>
  );
}
