"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      hint,
      error,
      id,
      className,
      disabled,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const messageId = error ? errorId : hint ? hintId : undefined;
    const ariaDescribedBy =
      [describedBy, messageId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="agency-checkbox-field">
        <label
          className={cx(
            "agency-checkbox",
            disabled && "agency-checkbox--disabled",
            className,
          )}
          htmlFor={inputId}
        >
          <input
            ref={ref}
            type="checkbox"
            id={inputId}
            className="agency-checkbox-input"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={ariaDescribedBy}
            {...props}
          />
          <span className="agency-checkbox-indicator" aria-hidden="true" />
          {label ? <span className="agency-checkbox-label">{label}</span> : null}
        </label>
        {error ? (
          <span id={errorId} role="alert" className="agency-field-error">
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className="agency-muted">
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);

type RadioGroupContextValue = {
  name: string;
  value?: string;
  onSelect: (value: string) => void;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null,
);

export type RadioGroupProps = {
  name: string;
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  className?: string;
  children: React.ReactNode;
};

export function RadioGroup({
  name,
  label,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  className,
  children,
}: RadioGroupProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
  const current = value ?? uncontrolled;
  const onSelect = (next: string) => {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <fieldset
      className={cx(
        "agency-radio-group",
        `agency-radio-group--${orientation}`,
        className,
      )}
    >
      {label ? <legend className="agency-label">{label}</legend> : null}
      <RadioGroupContext.Provider value={{ name, value: current, onSelect }}>
        <div className="agency-radio-group-options">{children}</div>
      </RadioGroupContext.Provider>
    </fieldset>
  );
}

export type RadioProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "value"
> & {
  value: string;
  label: string;
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio({ value, label, disabled, className, onChange, ...props }, ref) {
    const group = React.useContext(RadioGroupContext);
    if (!group) {
      throw new Error("Radio must be used inside RadioGroup.");
    }
    const inputId = React.useId();
    return (
      <label
        className={cx(
          "agency-radio",
          disabled && "agency-radio--disabled",
          className,
        )}
        htmlFor={inputId}
      >
        <input
          ref={ref}
          type="radio"
          id={inputId}
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={disabled}
          className="agency-radio-input"
          onChange={(event) => {
            group.onSelect(value);
            onChange?.(event);
          }}
          {...props}
        />
        <span className="agency-radio-indicator" aria-hidden="true" />
        <span className="agency-radio-label">{label}</span>
      </label>
    );
  },
);

export type SwitchProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "role" | "type" | "onChange"
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
};

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    {
      checked,
      defaultChecked,
      onCheckedChange,
      label,
      disabled,
      className,
      id,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;
    const [uncontrolled, setUncontrolled] = React.useState(defaultChecked ?? false);
    const isOn = checked ?? uncontrolled;
    const toggle = () => {
      if (disabled) return;
      const next = !isOn;
      if (checked === undefined) setUncontrolled(next);
      onCheckedChange?.(next);
    };

    return (
      <div className={cx("agency-switch-field", className)}>
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isOn}
          disabled={disabled}
          className={cx("agency-switch", isOn && "agency-switch--on")}
          onClick={toggle}
          {...props}
        >
          <span className="agency-switch-thumb" aria-hidden="true" />
        </button>
        {label ? (
          <label className="agency-switch-label" htmlFor={switchId}>
            {label}
          </label>
        ) : null}
      </div>
    );
  },
);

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

export type DialogContentProps = React.DialogHTMLAttributes<HTMLDialogElement> & {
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

export type ProgressIndicatorProps = {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  className?: string;
};

export function ProgressIndicator({
  value = 0,
  max = 100,
  indeterminate = false,
  label,
  className,
}: ProgressIndicatorProps) {
  if (indeterminate) {
    return (
      <div
        className={cx(
          "agency-progress",
          "agency-progress--indeterminate",
          className,
        )}
        role="progressbar"
        aria-busy="true"
        aria-valuetext={label ?? "Loading"}
        aria-label={label ?? "Loading"}
      >
        <span className="agency-progress-bar" />
      </div>
    );
  }

  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={cx("agency-progress", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={label}
    >
      <div className="agency-progress-track">
        <div
          className="agency-progress-bar"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

type TooltipChildProps = {
  className?: string;
  "aria-describedby"?: string;
};

export type TooltipProps = {
  content: React.ReactNode;
  children: React.ReactElement<TooltipChildProps>;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
};

export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: TooltipProps) {
  const tipId = React.useId();
  const child = React.cloneElement(children, {
    "aria-describedby": [children.props["aria-describedby"], tipId]
      .filter(Boolean)
      .join(" "),
    className: cx(children.props.className, "agency-tooltip-trigger"),
  } satisfies Partial<TooltipChildProps>);

  return (
    <span className={cx("agency-tooltip", `agency-tooltip--${side}`, className)}>
      {child}
      <span id={tipId} role="tooltip" className="agency-tooltip-content">
        {content}
      </span>
    </span>
  );
}

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;
export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>;
export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;
export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx("agency-card-header", className)}
        {...props}
      />
    );
  },
);

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle({ className, ...props }, ref) {
    return (
      <h3 ref={ref} className={cx("agency-card-title", className)} {...props} />
    );
  },
);

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(function CardDescription({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cx("agency-card-description", className)}
      {...props}
    />
  );
});

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx("agency-card-footer", className)}
        {...props}
      />
    );
  },
);