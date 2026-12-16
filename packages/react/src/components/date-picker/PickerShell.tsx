"use client";

import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../../intl/AgencyIntlProvider.js";
import { CalendarIcon } from "./icons.js";
import type { DatePickerClassNames, DatePickerSize } from "./types.js";

function motionEnabled() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches === false
  );
}

export type PickerShellProps = {
  id?: string;
  name?: string;
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  size?: DatePickerSize;
  disabled?: boolean;
  readOnly?: boolean;
  clearable?: boolean;
  required?: boolean;
  inline?: boolean;
  className?: string;
  classNames?: DatePickerClassNames;
  text: string;
  onTextChange: (value: string) => void;
  onTextCommit: (value: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hiddenValue?: string;
  leadingIcon?: React.ReactNode | null;
  trailingIcon?: React.ReactNode;
  popoverLabel: string;
  inputRef?: React.Ref<HTMLInputElement>;
  children: React.ReactNode;
};

export const PickerShell = React.forwardRef<HTMLDivElement, PickerShellProps>(
  function PickerShell(
    {
      id,
      name,
      label,
      hint,
      error,
      placeholder,
      size = "md",
      disabled = false,
      readOnly = false,
      clearable = false,
      required = false,
      inline = false,
      className,
      classNames,
      text,
      onTextChange,
      onTextCommit,
      open,
      onOpenChange,
      hiddenValue = "",
      leadingIcon,
      trailingIcon,
      popoverLabel,
      inputRef,
      children,
    },
    ref,
  ) {
    const intl = useAgencyIntl();
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const panelId = `${inputId}-panel`;
    const rootRef = useRef<HTMLDivElement | null>(null);
    const controlRef = useRef<HTMLDivElement | null>(null);
    const localInputRef = useRef<HTMLInputElement | null>(null);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const [portalEl, setPortalEl] = useState<HTMLElement | null>(null);
    const [present, setPresent] = useState(open || inline);

    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

    function assignInput(node: HTMLInputElement | null) {
      localInputRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) {
        (inputRef as React.MutableRefObject<HTMLInputElement | null>).current =
          node;
      }
    }

    useEffect(() => {
      const root = rootRef.current?.closest(".agency-root");
      setPortalEl(root instanceof HTMLElement ? root : document.body);
    }, []);

    useLayoutEffect(() => {
      if (inline) return;
      if (open) {
        setPresent(true);
        return;
      }
      if (!motionEnabled()) {
        setPresent(false);
        return;
      }
      const timer = window.setTimeout(() => setPresent(false), 120);
      return () => window.clearTimeout(timer);
    }, [inline, open]);

    useLayoutEffect(() => {
      if (inline || !present) return;
      const panel = panelRef.current;
      const anchor = controlRef.current;
      if (!panel || !anchor) return;

      function place() {
        if (!panel || !anchor) return;
        const rect = anchor.getBoundingClientRect();
        const margin = 8;
        const width = panel.offsetWidth;
        const height = panel.offsetHeight;
        let left = rect.left;
        let top = rect.bottom + 6;
        if (left + width > window.innerWidth - margin) {
          left = Math.max(margin, window.innerWidth - width - margin);
        }
        if (left < margin) left = margin;
        if (
          top + height > window.innerHeight - margin &&
          rect.top - height - 6 > margin
        ) {
          top = rect.top - height - 6;
        }
        panel.style.top = `${Math.round(top)}px`;
        panel.style.left = `${Math.round(left)}px`;
      }

      place();
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
      return () => {
        window.removeEventListener("resize", place);
        window.removeEventListener("scroll", place, true);
      };
    }, [inline, present, open, children]);

    useEffect(() => {
      if (!open || inline) return;
      function onPointerDown(event: MouseEvent) {
        const target = event.target as Node;
        if (
          rootRef.current?.contains(target) ||
          panelRef.current?.contains(target)
        ) {
          return;
        }
        onOpenChange(false);
      }
      function onKeyDown(event: KeyboardEvent) {
        if (event.key !== "Escape") return;
        event.preventDefault();
        onOpenChange(false);
        localInputRef.current?.focus();
      }
      document.addEventListener("mousedown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("mousedown", onPointerDown);
        document.removeEventListener("keydown", onKeyDown);
      };
    }, [inline, onOpenChange, open]);

    const isInvalid = Boolean(error);
    const describedBy = error ? errorId : hint ? hintId : undefined;
    const icon = leadingIcon === undefined ? <CalendarIcon /> : leadingIcon;
    const canOpen = !disabled && !readOnly;

    function openPanel() {
      if (canOpen) onOpenChange(true);
    }

    function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
      if (!canOpen) return;
      if (
        (event.key === "ArrowDown" ||
          (event.altKey && event.key === "ArrowDown") ||
          event.key === "Enter") &&
        !open
      ) {
        event.preventDefault();
        onOpenChange(true);
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        onOpenChange(false);
      }
    }

    function trapTab(event: React.KeyboardEvent<HTMLDivElement>) {
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]):not([tabindex='-1']), [href], input:not([disabled])",
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    const panel = (
      <div
        ref={panelRef}
        id={panelId}
        role={inline ? "region" : "dialog"}
        aria-modal={inline ? undefined : false}
        aria-label={popoverLabel}
        className={cx(
          inline ? "agency-datepicker-inline" : "agency-datepicker-popover",
          `agency-datepicker-panel--${size}`,
          !inline && open && "agency-datepicker-popover--enter",
          !inline && !open && "agency-datepicker-popover--leave",
          classNames?.popover,
        )}
        onMouseDown={(event) => event.preventDefault()}
        onKeyDown={trapTab}
      >
        {children}
      </div>
    );

    return (
      <div
        ref={rootRef}
        className={cx(
          "agency-field",
          "agency-datepicker",
          `agency-datepicker--${size}`,
          className,
          classNames?.root,
        )}
        data-size={size}
        data-invalid={isInvalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        data-readonly={readOnly ? "true" : undefined}
      >
        {label ? (
          <label
            className={cx("agency-label", classNames?.label)}
            htmlFor={inline ? undefined : inputId}
          >
            {label}
          </label>
        ) : null}

        {inline ? null : (
          <div
            ref={controlRef}
            className={cx(
              "agency-datepicker-control",
              `agency-datepicker-control--${size}`,
              isInvalid && "agency-datepicker-control--invalid",
              disabled && "agency-datepicker-control--disabled",
              open && "agency-datepicker-control--open",
              classNames?.control,
            )}
            onMouseDown={(event) => {
              if (!canOpen) return;
              if ((event.target as HTMLElement).closest("button")) return;
              event.preventDefault();
              openPanel();
              localInputRef.current?.focus();
            }}
          >
            {icon ? (
              <span className="agency-datepicker-icon" aria-hidden="true">
                {icon}
              </span>
            ) : null}
            <input
              ref={assignInput}
              id={inputId}
              className={cx("agency-datepicker-input", classNames?.input)}
              value={text}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              required={required}
              autoComplete="off"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={present ? panelId : undefined}
              aria-invalid={isInvalid || undefined}
              aria-describedby={describedBy}
              onChange={(event) => onTextChange(event.target.value)}
              onClick={() => openPanel()}
              onKeyDown={onInputKeyDown}
              onBlur={(event) => {
                const next = event.relatedTarget;
                if (
                  next &&
                  (rootRef.current?.contains(next) ||
                    panelRef.current?.contains(next))
                ) {
                  return;
                }
                onTextCommit(text);
              }}
            />
            {trailingIcon ? (
              <span className="agency-datepicker-trailing">{trailingIcon}</span>
            ) : null}
            {clearable && text && !disabled && !readOnly ? (
              <button
                type="button"
                className="agency-datepicker-clear"
                aria-label={intl.t("common.clear")}
                onClick={() => {
                  onTextChange("");
                  onTextCommit("");
                  onOpenChange(false);
                }}
              >
                ×
              </button>
            ) : null}
          </div>
        )}

        {name ? <input type="hidden" name={name} value={hiddenValue} /> : null}

        {inline ? panel : null}
        {!inline && present && portalEl ? createPortal(panel, portalEl) : null}

        {error ? (
          <span
            id={errorId}
            role="alert"
            className={cx("agency-field-error", classNames?.error)}
          >
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className={cx("agency-muted", classNames?.hint)}>
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);
