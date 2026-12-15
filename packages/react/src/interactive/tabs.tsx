"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type TabsVariant = "underline" | "pills" | "enclosed";
export type TabsSize = "sm" | "md" | "lg";
export type TabsOrientation = "horizontal" | "vertical";

export type TabsClassNames = {
  root?: string;
  list?: string;
  trigger?: string;
  content?: string;
};

type TabsContextValue = {
  baseId: string;
  value: string;
  setValue: (next: string) => void;
  variant: TabsVariant;
  size: TabsSize;
  orientation: TabsOrientation;
  classNames?: TabsClassNames;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

export type TabsProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
  size?: TabsSize;
  orientation?: TabsOrientation;
  classNames?: TabsClassNames;
};

export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  variant = "underline",
  size = "md",
  orientation = "horizontal",
  className,
  classNames,
  children,
  ...props
}: TabsProps) {
  const baseId = React.useId();
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const current = value ?? uncontrolled;

  const setValue = React.useCallback(
    (next: string) => {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  return (
    <TabsContext.Provider
      value={{
        baseId,
        value: current,
        setValue,
        variant,
        size,
        orientation,
        classNames,
      }}
    >
      <div
        className={cx(
          "agency-tabs",
          `agency-tabs--${variant}`,
          `agency-tabs--${size}`,
          `agency-tabs--${orientation}`,
          className,
          classNames?.root,
        )}
        data-variant={variant}
        data-size={size}
        data-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabsListProps = React.HTMLAttributes<HTMLDivElement>;

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList({ className, onKeyDown, ...props }, ref) {
    const ctx = React.useContext(TabsContext);
    if (!ctx) throw new Error("TabsList must be used inside Tabs.");
    const listRef = React.useRef<HTMLDivElement | null>(null);
    React.useImperativeHandle(ref, () => listRef.current as HTMLDivElement);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const horizontal = ctx.orientation === "horizontal";
      const nextKey = horizontal ? "ArrowRight" : "ArrowDown";
      const prevKey = horizontal ? "ArrowLeft" : "ArrowUp";
      if (![nextKey, prevKey, "Home", "End"].includes(event.key)) return;

      const tabs = Array.from(
        listRef.current?.querySelectorAll<HTMLButtonElement>(
          '[role="tab"]:not(:disabled)',
        ) ?? [],
      );
      if (tabs.length === 0) return;

      const activeIndex = tabs.indexOf(
        document.activeElement as HTMLButtonElement,
      );
      let nextIndex = activeIndex;
      if (event.key === nextKey) nextIndex = (activeIndex + 1) % tabs.length;
      else if (event.key === prevKey)
        nextIndex = (activeIndex - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;

      event.preventDefault();
      const target = tabs[nextIndex];
      target?.focus();
      const nextVal = target?.getAttribute("data-value");
      if (nextVal !== null && nextVal !== undefined) ctx.setValue(nextVal);
    };

    return (
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={ctx.orientation}
        className={cx("agency-tabs-list", ctx.classNames?.list, className)}
        onKeyDown={handleKeyDown}
        {...props}
      />
    );
  },
);

export type TabsTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value: string;
  leading?: React.ReactNode;
  badge?: React.ReactNode;
};

export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  TabsTriggerProps
>(function TabsTrigger(
  { value, leading, badge, disabled, className, children, onClick, ...props },
  ref,
) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error("TabsTrigger must be used inside Tabs.");
  const selected = ctx.value === value;
  const tabId = `${ctx.baseId}-tab-${value}`;
  const panelId = `${ctx.baseId}-panel-${value}`;

  return (
    <button
      ref={ref}
      id={tabId}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      data-value={value}
      data-state={selected ? "active" : "inactive"}
      className={cx(
        "agency-tabs-trigger",
        selected && "agency-tabs-trigger--active",
        ctx.classNames?.trigger,
        className,
      )}
      onClick={(event) => {
        if (!disabled) ctx.setValue(value);
        onClick?.(event);
      }}
      {...props}
    >
      {leading ? (
        <span className="agency-tabs-leading" aria-hidden="true">
          {leading}
        </span>
      ) : null}
      <span>{children}</span>
      {badge ? <span className="agency-tabs-badge">{badge}</span> : null}
    </button>
  );
});

export type TabsContentProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
};

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  function TabsContent({ value, className, children, ...props }, ref) {
    const ctx = React.useContext(TabsContext);
    if (!ctx) throw new Error("TabsContent must be used inside Tabs.");
    const selected = ctx.value === value;
    if (!selected) return null;

    const tabId = `${ctx.baseId}-tab-${value}`;
    const panelId = `${ctx.baseId}-panel-${value}`;

    return (
      <div
        ref={ref}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId}
        tabIndex={0}
        data-state="active"
        className={cx(
          "agency-tabs-content",
          ctx.classNames?.content,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
