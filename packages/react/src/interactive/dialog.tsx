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

export type DialogSize = "sm" | "md" | "lg";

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

export type DialogContentProps =
  React.DialogHTMLAttributes<HTMLDialogElement> & {
    size?: DialogSize;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
    closeLabel?: string;
  };

export const DialogContent = React.forwardRef<
  HTMLDialogElement,
  DialogContentProps
>(function DialogContent(
  {
    size = "md",
    className,
    children,
    title,
    description,
    footer,
    closeLabel,
    onCancel,
    ...props
  },
  ref,
) {
  const intl = useAgencyIntl();
  const ctx = React.useContext(DialogContext);
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);
  const titleId = React.useId();
  const descId = React.useId();
  const resolvedCloseLabel = closeLabel ?? intl.t("common.closeDialog");

  React.useImperativeHandle(ref, () => dialogRef.current as HTMLDialogElement);

  React.useEffect(() => {
    const node = dialogRef.current;
    if (!node || !ctx) return;
    if (ctx.open && !node.open) {
      if (typeof node.showModal === "function") node.showModal();
      else node.setAttribute("open", "");
    }
    if (!ctx.open && node.open) {
      if (typeof node.close === "function") node.close();
      else node.removeAttribute("open");
    }
  }, [ctx?.open]);

  if (!ctx) return null;

  return (
    <dialog
      ref={dialogRef}
      className={cx("agency-dialog", `agency-dialog--${size}`, className)}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      data-size={size}
      data-state={ctx.open ? "open" : "closed"}
      onCancel={(event) => {
        ctx.setOpen(false);
        onCancel?.(event);
      }}
      onClose={() => ctx.setOpen(false)}
      {...props}
    >
      <form method="dialog" className="agency-dialog-panel">
        <header className="agency-dialog-header">
          <div className="agency-dialog-heading">
            {title ? (
              <h2 id={titleId} className="agency-dialog-title">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p id={descId} className="agency-dialog-description">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            className="agency-dialog-close"
            aria-label={resolvedCloseLabel}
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
        </header>
        <div className="agency-dialog-body">{children}</div>
        {footer ? (
          <footer className="agency-dialog-footer">{footer}</footer>
        ) : null}
      </form>
    </dialog>
  );
});
