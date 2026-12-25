"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

export type DialogSize = "sm" | "md" | "lg" | "wide" | "default";

/** Map public size aliases onto CSS modifiers. */
export function resolveDialogSizeClass(size: DialogSize = "md"): string {
  if (size === "default") return "md";
  if (size === "wide") return "wide";
  return size;
}

export type DialogProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
};

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: DialogProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen ?? false);
  const isOpen = open ?? uncontrolled;
  const setOpen = (next: boolean) => {
    if (open === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  };

  return (
    <DialogContext.Provider value={{ open: isOpen, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

export type DialogTriggerProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
  };

export const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  DialogTriggerProps
>(function DialogTrigger({ asChild = false, onClick, ...props }, ref) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error("DialogTrigger requires Dialog.");
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      {...(!asChild ? { type: "button" as const } : {})}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        ctx.setOpen(true);
        onClick?.(event);
      }}
      {...props}
    />
  );
});

export type DialogClassNames = {
  dialog?: string;
  panel?: string;
  header?: string;
  title?: string;
  description?: string;
  body?: string;
  footer?: string;
  close?: string;
};

export type DialogContentProps =
  React.DialogHTMLAttributes<HTMLDialogElement> & {
    size?: DialogSize;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
    closeLabel?: string;
    /** When false, Escape does not dismiss (static backdrop pattern). Default true. */
    closeOnEscape?: boolean;
    /** Scroll long body content inside the panel. */
    scrollable?: boolean;
    /** Hide the header close (X) control; use footer/actions to dismiss. */
    hideCloseButton?: boolean;
    classNames?: DialogClassNames;
  };

export const DialogContent = React.forwardRef<
  HTMLDialogElement,
  DialogContentProps
>(function DialogContent(
  {
    size = "md",
    className,
    classNames,
    children,
    title,
    description,
    footer,
    closeLabel,
    closeOnEscape = true,
    scrollable = false,
    hideCloseButton = false,
    onCancel,
    ...props
  },
  ref,
) {
  const intl = useAgencyIntl();
  const ctx = React.useContext(DialogContext);
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const previouslyFocused = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const descId = React.useId();
  const sizeClass = resolveDialogSizeClass(size);
  const resolvedCloseLabel = closeLabel ?? intl.t("common.closeDialog");

  React.useImperativeHandle(ref, () => dialogRef.current as HTMLDialogElement);

  React.useEffect(() => {
    const node = dialogRef.current;
    if (!node || !ctx) return;
    if (ctx.open && !node.open) {
      previouslyFocused.current = document.activeElement as HTMLElement | null;
      if (typeof node.showModal === "function") node.showModal();
      else node.setAttribute("open", "");
    }
    if (!ctx.open && node.open) {
      if (typeof node.close === "function") node.close();
      else node.removeAttribute("open");
      previouslyFocused.current?.focus?.();
    }
  }, [ctx?.open]);

  if (!ctx) return null;

  return (
    <dialog
      ref={dialogRef}
      className={cx(
        "agency-dialog",
        `agency-dialog--${sizeClass}`,
        scrollable && "agency-dialog--scrollable",
        className,
        classNames?.dialog,
      )}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      data-size={size}
      data-state={ctx.open ? "open" : "closed"}
      data-close-on-escape={closeOnEscape ? "true" : "false"}
      onCancel={(event) => {
        if (!closeOnEscape) {
          event.preventDefault();
          return;
        }
        ctx.setOpen(false);
        onCancel?.(event);
      }}
      onClose={() => ctx.setOpen(false)}
      {...props}
    >
      <div className={cx("agency-dialog-panel", classNames?.panel)}>
        <header className={cx("agency-dialog-header", classNames?.header)}>
          <div className="agency-dialog-heading">
            {title ? (
              <h2
                id={titleId}
                className={cx("agency-dialog-title", classNames?.title)}
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p
                id={descId}
                className={cx(
                  "agency-dialog-description",
                  classNames?.description,
                )}
              >
                {description}
              </p>
            ) : null}
          </div>
          {hideCloseButton ? null : (
            <button
              type="button"
              className={cx("agency-dialog-close", classNames?.close)}
              aria-label={resolvedCloseLabel}
              onClick={() => ctx.setOpen(false)}
            >
              <svg
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          )}
        </header>
        <div className={cx("agency-dialog-body", classNames?.body)}>
          {children}
        </div>
        {footer ? (
          <footer className={cx("agency-dialog-footer", classNames?.footer)}>
            {footer}
          </footer>
        ) : null}
      </div>
    </dialog>
  );
});
