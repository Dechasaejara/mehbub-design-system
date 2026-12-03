"use client";

import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";
import { AdminStatusBadge } from "./status-badge.js";

export type AdminPageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: string | null;
  meta?: ReactNode;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  variant?: "list" | "record";
  className?: string;
};

export function AdminPageHeader({
  title,
  description,
  icon,
  status,
  meta,
  breadcrumb,
  actions,
  variant,
  className,
}: AdminPageHeaderProps) {
  const mode = variant ?? (status ? "record" : "list");
  const hasSide = Boolean(meta || actions || (mode === "record" && status));

  return (
    <header
      className={cx(
        "agency-admin-page-header",
        mode === "record" && "agency-admin-page-header--record",
        className,
      )}
    >
      <div className="agency-admin-page-header-copy">
        {breadcrumb ? (
          <div className="agency-admin-page-header-crumb">{breadcrumb}</div>
        ) : null}
        <div className="agency-admin-page-header-heading">
          {icon ? (
            <span className="agency-admin-page-header-icon" aria-hidden>
              {icon}
            </span>
          ) : null}
          <h1 className="agency-admin-page-header-title">{title}</h1>
        </div>
        {description ? (
          <p className="agency-admin-page-header-desc">{description}</p>
        ) : null}
      </div>
      {hasSide ? (
        <div className="agency-admin-page-header-side">
          {mode === "record" && status ? (
            <HeaderStatus status={status} />
          ) : null}
          {meta ? (
            <div className="agency-admin-page-header-meta">{meta}</div>
          ) : null}
          {actions ? (
            <div className="agency-admin-page-header-actions">{actions}</div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

function HeaderStatus({ status }: { status: string }) {
  const { t } = useAgencyIntl();
  return (
    <div className="agency-admin-page-header-status">
      <span className="agency-admin-page-header-status-label">
        {t("common.status")}
      </span>
      <AdminStatusBadge status={status} />
    </div>
  );
}

export function HeaderFact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="agency-admin-header-fact">
      <span className="agency-admin-header-fact-label">{label}</span>
      <span className="agency-admin-header-fact-value">{children}</span>
    </div>
  );
}
