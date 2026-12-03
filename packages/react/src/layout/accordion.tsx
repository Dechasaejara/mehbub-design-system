"use client";

import { useId, useState, type ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { DropdownChevron } from "../shell/DropdownChevron.js";
import { Card } from "../components/card.js";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
};

export function Accordion({
  items,
  type = "single",
  defaultValue,
  className,
}: {
  items: AccordionItem[];
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  className?: string;
}) {
  const groupId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() => {
    if (defaultValue === undefined) {
      return type === "single" && items[0] ? [items[0].id] : [];
    }
    return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
  });

  function toggle(id: string) {
    setOpenIds((current) => {
      const isOpen = current.includes(id);
      if (type === "single") return isOpen ? [] : [id];
      return isOpen ? current.filter((item) => item !== id) : [...current, id];
    });
  }

  return (
    <div className={cx("agency-accordion", className)}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const panelId = `${groupId}-${item.id}-panel`;

        const triggerId = `${groupId}-${item.id}-trigger`;

        return (
          <Card key={item.id} className="agency-accordion-item">
            <h2 className="agency-accordion-heading">
              <button
                id={triggerId}
                type="button"
                className="agency-accordion-trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span className="agency-accordion-title">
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
                className="agency-accordion-panel"
                role="region"
                aria-labelledby={triggerId}
              >
                {item.children}
              </div>
            ) : null}
          </Card>
        );
      })}
    </div>
  );
}
