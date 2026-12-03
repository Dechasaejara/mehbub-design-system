import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Button } from "../components/button.js";
import { LoadingIndicator } from "./loading.js";

export type QueryErrorState = {
  title?: string;
  message: string;
  details?: string[];
};

export function PageErrorState({
  error,
  onRetry,
  retryLabel = "Try again",
}: {
  error: QueryErrorState;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  return (
    <div className="agency-admin-page-error" role="alert">
      <h2 className="agency-admin-page-error-title">
        {error.title ?? "Something went wrong"}
      </h2>
      <p className="agency-admin-page-error-message">{error.message}</p>
      {error.details?.length ? (
        <ul className="agency-admin-page-error-details">
          {error.details.map((detail, index) => (
            <li key={`${index}-${detail}`}>{detail}</li>
          ))}
        </ul>
      ) : null}
      {onRetry ? (
        <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function SectionErrorState({
  message,
  details,
  className,
}: {
  message: string;
  details?: string[];
  className?: string;
}) {
  return (
    <div className={cx("agency-admin-section-error", className)} role="status">
      <p>{message}</p>
      {details?.length ? (
        <ul className="agency-admin-section-error-details">
          {details.map((detail, index) => (
            <li key={`${index}-${detail}`}>{detail}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function SkeletonBar({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cx("agency-admin-skeleton", className)}
      style={style}
      aria-hidden
    />
  );
}

export function ListGridSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div
      className="agency-admin-grid-skeleton"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="agency-sr-only">{label}</span>
      <SkeletonBar className="agency-admin-grid-skeleton-toolbar" />
      {Array.from({ length: 8 }, (_, row) => (
        <SkeletonBar
          key={row}
          className="agency-admin-grid-skeleton-row"
          style={{ width: `${70 + (row % 3) * 8}%` }}
        />
      ))}
    </div>
  );
}

export function PageLoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <LoadingIndicator
      layout="centered"
      size="lg"
      label={label}
      className="agency-admin-page-loading"
    />
  );
}
