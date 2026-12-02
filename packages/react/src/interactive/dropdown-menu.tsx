"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
type DropdownContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  menuId: string;
};

const DropdownContext = React.createContext<DropdownContextValue | null>(null);

export type DropdownMenuProps = {
  children: React.ReactNode;
  className?: string;
};

export function DropdownMenu({ children, className }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const triggerId = React.useId();
  const menuId = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerId, menuId }}>
      <div ref={rootRef} className={cx("agency-dropdown", className)}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export type DropdownMenuTriggerProps =
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>(function DropdownMenuTrigger(
  { className, children, onClick, ...props },
  ref,
) {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) throw new Error("DropdownMenuTrigger requires DropdownMenu.");
  return (
    <button
      ref={ref}
      type="button"
      id={ctx.triggerId}
      className={cx("agency-dropdown-trigger", className)}
      aria-haspopup="menu"
      aria-expanded={ctx.open}
      aria-controls={ctx.menuId}
      onClick={(event) => {
        ctx.setOpen(!ctx.open);
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
});

export type DropdownMenuContentProps = React.HTMLAttributes<HTMLDivElement>;

export function DropdownMenuContent({
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) throw new Error("DropdownMenuContent requires DropdownMenu.");
  if (!ctx.open) return null;
  return (
    <div
      id={ctx.menuId}
      role="menu"
      className={cx("agency-dropdown-menu", className)}
      aria-labelledby={ctx.triggerId}
      {...props}
    >
      {children}
    </div>
  );
}

export type DropdownMenuItemProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const DropdownMenuItem = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuItemProps
>(function DropdownMenuItem(
  { className, children, onClick, ...props },
  ref,
) {
  const ctx = React.useContext(DropdownContext);
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      className={cx("agency-dropdown-item", className)}
      onClick={(event) => {
        onClick?.(event);
        ctx?.setOpen(false);
      }}
      {...props}
    >
      {children}
    </button>
  );
});