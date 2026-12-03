"use client";

import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";
import { statusTone, type StatusBadgeTone } from "./status-tone.js";

export type AdminStatusBadgeProps = {
  status?: string | null;
  label?: string;
  tone?: StatusBadgeTone;
  className?: string;
};

export function AdminStatusBadge({
  status,
  label,
  tone,
  className,
}: AdminStatusBadgeProps) {
  const { getStatusLabel } = useAgencyIntl();
  const resolvedTone = tone ?? statusTone(status);
  const text = label ?? getStatusLabel(status);
  return (
    <span
      className={cx(
        "agency-admin-status-badge",
        `agency-admin-status-badge--${resolvedTone}`,
        className,
      )}
    >
      {text}
    </span>
  );
}
