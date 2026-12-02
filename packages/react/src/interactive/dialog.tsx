"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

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

export type DialogTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  DialogTriggerProps
>(function DialogTrigger({ onClick, ...props }, ref) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error("DialogTrigger requires Dialog.");
  return (
    <button
      ref={ref}
      type="button"
      onClick={(event) => {
        ctx.setOpen(true);
        onClick?.(event);
      }}
      {...props}
    />
  );
});

export type DialogContentProps =
  React.DialogHTMLAttributes<HTMLDialogElement> & {
    title?: string;
    description?: string;
    closeLabel?: string;
  };

export const DialogContent = React.forwardRef<
  HTMLDialogElement,
  DialogContentProps
>(function DialogContent(
  {
    className,
    children,
    title,
    description,
    closeLabel = "Close dialog",
    onCancel,
    ...props
  },
  ref,
) {
  const ctx = React.useContext(DialogContext);
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);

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
      className={cx("agency-dialog", className)}
      onCancel={(event) => {
        ctx.setOpen(false);
        onCancel?.(event);
      }}
      onClose={() => ctx.setOpen(false)}
      {...props}
    >
      <form method="dialog" className="agency-dialog-panel">
        <header className="agency-dialog-header">
          {title ? <h2 className="agency-dialog-title">{title}</h2> : null}
          <button
            type="submit"
            className="agency-dialog-close"
            aria-label={closeLabel}
          >
            ×
          </button>
        </header>
        {description ? (
          <p className="agency-dialog-description">{description}</p>
        ) : null}
        <div className="agency-dialog-body">{children}</div>
      </form>
    </dialog>
  );
});
