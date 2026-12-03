export type StatusBadgeTone = "ok" | "warn" | "bad" | "info" | "muted";

const TONES: Record<string, StatusBadgeTone> = {
  ACTIVE: "ok",
  APPROVED: "ok",
  ISSUED: "ok",
  VERIFIED: "ok",
  GENUINE: "ok",
  DELIVERED: "ok",
  COMPLETED: "ok",
  SUCCESS: "ok",
  SUCCESSFUL: "ok",
  DRAFT: "muted",
  INACTIVE: "muted",
  RETIRED: "muted",
  CLOSED: "muted",
  CANCELLED: "muted",
  CANCELED: "muted",
  PENDING: "info",
  IN_REVIEW: "info",
  PROCESSING: "warn",
  FAILED: "bad",
  REJECTED: "bad",
  DENIED: "bad",
  CRITICAL: "bad",
};

export function statusTone(status?: string | null): StatusBadgeTone {
  if (!status) return "muted";
  return TONES[status.toUpperCase().replace(/\s+/g, "_")] ?? "info";
}

export function formatStatusLabel(status?: string | null): string {
  if (!status) return "—";
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
