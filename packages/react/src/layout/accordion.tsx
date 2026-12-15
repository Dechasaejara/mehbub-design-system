"use client";

import { useId, useState, type ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { DropdownChevron } from "../shell/DropdownChevron.js";
import { Card } from "../components/card.js";

export type AccordionVariant = "card" | "bordered" | "flush";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
};

export type AccordionClassNames = {
  root?: string;
  item?: string;
  trigger?: string;
  title?: string;
  panel?: string;
};

export type AccordionProps = {
  items: AccordionItem[];
  type?: "single" | "multiple";
  variant?: AccordionVariant;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (openIds: string[]) => void;
  className?: string;
  classNames?: AccordionClassNames;
};

function normalizeValue(val?: string | string[]): string[] {
  if (val === undefined) return [];
  return Array.isArray(val) ? val : [val];
}

export function Accordion({
  items,
  type = "single",
  variant = "card",
  value,
  defaultValue,
  onValueChange,
  className,
  classNames,
}: AccordionProps) {
  const groupId = useId();
  const [uncontrolled, setUncontrolled] = useState<string[]>(() => {
    if (defaultValue === undefined) {
      const firstEnabled = items.find((item) => !item.disabled);
      return type === "single" && firstEnabled ? [firstEnabled.id] : [];
    }
    return normalizeValue(defaultValue);
  });

  const openIds = value !== undefined ? normalizeValue(value) : uncontrolled;

  function toggle(id: string) {
    const isOpen = openIds.includes(id);
    const next =
      type === "single"
        ? isOpen
          ? []
          : [id]
        : isOpen
          ? openIds.filter((item) => item !== id)
          : [...openIds, id];
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  }

  return (
    <div
      className={cx(
        "agency-accordion",
        `agency-accordion--${variant}`,
        className,
        classNames?.root,
      )}
      data-variant={variant}
    >
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const panelId = `${groupId}-${item.id}-panel`;
        const triggerId = `${groupId}-${item.id}-trigger`;
        const state = open ? "open" : "closed";

        const content = (
          <>
            <h2 className="agency-accordion-heading">
              <button
                id={triggerId}
                type="button"
                className={cx("agency-accordion-trigger", classNames?.trigger)}
                aria-expanded={open}
                aria-controls={panelId}
                disabled={item.disabled}
                data-state={state}
                onClick={() => !item.disabled && toggle(item.id)}
              >
                <span
                  className={cx("agency-accordion-title", classNames?.title)}
                >
                  {item.title}
                  {item.meta ? (
                    <span className="agency-accordion-meta">{item.meta}</span>
                  ) : null}
                </span>
                <DropdownChevron open={open} />
              </button>
            </h2>
            {open ? (
              <div
                id={panelId}
                className={cx("agency-accordion-panel", classNames?.panel)}
                role="region"
                aria-labelledby={triggerId}
                data-state={state}
              >
                {item.children}
              </div>
            ) : null}
          </>
        );

        if (variant === "card") {
          return (
            <Card
              key={item.id}
              padding="none"
              className={cx(
                "agency-accordion-item",
                item.disabled && "agency-accordion-item--disabled",
                classNames?.item,
              )}
              data-state={state}
              data-disabled={item.disabled ? "true" : undefined}
            >
              {content}
            </Card>
          );
        }

        return (
          <div
            key={item.id}
            className={cx(
              "agency-accordion-item",
              item.disabled && "agency-accordion-item--disabled",
              classNames?.item,
            )}
            data-state={state}
            data-disabled={item.disabled ? "true" : undefined}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
