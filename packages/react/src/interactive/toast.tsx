"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type ToastTone = "neutral" | "info" | "success" | "warning" | "danger";
export type ToastPosition =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

export type ToastAction = {
  label: string;
  onClick: () => void;
};

export type ToastInput = {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: ToastTone;
  /** Auto-dismiss delay in ms. Pass 0 to persist until dismissed. Defaults to 5000. */
  duration?: number;
  action?: ToastAction;
};

export type ToastRecord = Required<
  Pick<ToastInput, "id" | "tone" | "duration">
> &
  Omit<ToastInput, "id" | "tone" | "duration">;

type ToastContextValue = {
  toasts: ToastRecord[];
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

export type ToastClassNames = {
  container?: string;
  toast?: string;
  title?: string;
  description?: string;
  action?: string;
  dismiss?: string;
};

export type ToastProviderProps = {
  children: React.ReactNode;
  position?: ToastPosition;
  maxVisible?: number;
  defaultDuration?: number;
  classNames?: ToastClassNames;
};

let toastSeq = 0;

export function ToastProvider({
  children,
  position = "bottom-right",
  maxVisible = 5,
  defaultDuration = 5000,
  classNames,
}: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const dismissAll = React.useCallback(() => {
    setToasts([]);
  }, []);

  const toast = React.useCallback(
    (input: ToastInput) => {
      const id = input.id ?? `agency-toast-${++toastSeq}`;
      const record: ToastRecord = {
        ...input,
        id,
        tone: input.tone ?? "neutral",
        duration: input.duration ?? defaultDuration,
      };
      setToasts((prev) => [
        ...prev.filter((item) => item.id !== id).slice(-(maxVisible - 1)),
        record,
      ]);
      return id;
    },
    [defaultDuration, maxVisible],
  );

  const value = React.useMemo(
    () => ({ toasts, toast, dismiss, dismissAll }),
    [toasts, toast, dismiss, dismissAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster position={position} classNames={classNames} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside ToastProvider.");
  }
  return ctx;
}

function ToastToneIcon({ tone }: { tone: ToastTone }) {
  if (tone === "success") {
    return (
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="6.5" />
        <path d="M5.2 8.2 7.1 10l3.7-3.8" />
      </svg>
    );
  }
  if (tone === "danger") {
    return (
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="6.5" />
        <path d="M8 4.8v3.7M8 11.2h.01" />
      </svg>
    );
  }
  if (tone === "warning") {
    return (
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 2.2 14.3 13H1.7L8 2.2Z" />
        <path d="M8 6.2v3.1M8 11.3h.01" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 7.2v3.6M8 5h.01" />
    </svg>
  );
}

function ToastItem({
  record,
  onDismiss,
  classNames,
}: {
  record: ToastRecord;
  onDismiss: (id: string) => void;
  classNames?: ToastClassNames;
}) {
  const intl = useAgencyIntl();
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (record.duration <= 0 || paused) return;
    const timer = window.setTimeout(
      () => onDismiss(record.id),
      record.duration,
    );
    return () => window.clearTimeout(timer);
  }, [record.id, record.duration, paused, onDismiss]);

  const role = record.tone === "danger" ? "alert" : "status";

  return (
    <div
      role={role}
      aria-live={record.tone === "danger" ? "assertive" : "polite"}
      className={cx(
        "agency-toast",
        `agency-toast--${record.tone}`,
        classNames?.toast,
      )}
      data-tone={record.tone}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="agency-toast-icon">
        <ToastToneIcon tone={record.tone} />
      </span>
      <div className="agency-toast-body">
        <div className={cx("agency-toast-title", classNames?.title)}>
          {record.title}
        </div>
        {record.description ? (
          <div
            className={cx("agency-toast-description", classNames?.description)}
          >
            {record.description}
          </div>
        ) : null}
        {record.action ? (
          <button
            type="button"
            className={cx("agency-toast-action", classNames?.action)}
            onClick={() => {
              record.action?.onClick();
              onDismiss(record.id);
            }}
          >
            {record.action.label}
          </button>
        ) : null}
      </div>
      <button
        type="button"
        className={cx("agency-toast-dismiss", classNames?.dismiss)}
        aria-label={intl.t("common.dismiss")}
        onClick={() => onDismiss(record.id)}
      >
        <svg
          viewBox="0 0 12 12"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 3l6 6M9 3l-6 6" />
        </svg>
      </button>
    </div>
  );
}

export type ToasterProps = {
  position?: ToastPosition;
  className?: string;
  classNames?: ToastClassNames;
};

export function Toaster({
  position = "bottom-right",
  className,
  classNames,
}: ToasterProps) {
  const ctx = React.useContext(ToastContext);
  if (!ctx || ctx.toasts.length === 0) return null;

  return (
    <div
      className={cx(
        "agency-toaster",
        `agency-toaster--${position}`,
        className,
        classNames?.container,
      )}
      data-position={position}
    >
      {ctx.toasts.map((record) => (
        <ToastItem
          key={record.id}
          record={record}
          onDismiss={ctx.dismiss}
          classNames={classNames}
        />
      ))}
    </div>
  );
}
