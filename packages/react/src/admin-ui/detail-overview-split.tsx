import type { ReactNode } from "react";
import { NavIcon } from "../shell/NavIcon.js";

export type DetailOverviewSplitProps = {
  overview: ReactNode;
  lifecycle?: ReactNode;
};

export type DetailOverviewCardProps = {
  title: string;
  description?: string;
  icon?: string | ReactNode;
  children: ReactNode;
};

function renderIcon(icon: string | ReactNode | undefined) {
  if (typeof icon === "string" || icon == null) {
    return <NavIcon name={typeof icon === "string" ? icon : "record"} />;
  }
  return icon;
}

export function DetailOverviewSplit({
  overview,
  lifecycle,
}: DetailOverviewSplitProps) {
  return (
    <div className="ds-detail-overview-split">
      <div className="ds-detail-overview-split-main">{overview}</div>
      {lifecycle ? (
        <div className="ds-detail-overview-split-aside">{lifecycle}</div>
      ) : null}
    </div>
  );
}

export function DetailOverviewCard({
  title,
  description,
  icon,
  children,
}: DetailOverviewCardProps) {
  return (
    <div className="ds-detail-overview-card">
      <div className="ds-detail-overview-card-head">
        <span className="ds-detail-overview-card-icon" aria-hidden>
          {renderIcon(icon)}
        </span>
        <div className="ds-detail-overview-card-heading">
          <h2 className="ds-detail-overview-card-title">{title}</h2>
          {description ? (
            <p className="ds-detail-overview-card-desc">{description}</p>
          ) : null}
        </div>
        <svg
          className="ds-detail-overview-dotgrid"
          width="88"
          height="36"
          viewBox="0 0 88 36"
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 12 }).map((__, col) => (
              <circle
                key={`${row}-${col}`}
                cx={4 + col * 7}
                cy={4 + row * 7}
                r="1.25"
                fill="currentColor"
              />
            )),
          )}
        </svg>
      </div>
      <div className="ds-detail-overview-card-body">{children}</div>
      <span className="ds-detail-overview-watermark" aria-hidden>
        {renderIcon(icon)}
      </span>
    </div>
  );
}
