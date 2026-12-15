"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type BreadcrumbItem = {
  label: React.ReactNode;
  href?: string;
};

export type BreadcrumbProps = Omit<
  React.ComponentPropsWithoutRef<"nav">,
  "children"
> & {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
};

export function Breadcrumb({
  items,
  separator = "/",
  className,
  ...props
}: BreadcrumbProps) {
  const intl = useAgencyIntl();
  return (
    <nav
      aria-label={intl.t("common.breadcrumb")}
      className={cx("agency-breadcrumb", className)}
      {...props}
    >
      <ol className="agency-breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`breadcrumb-item-${index}`}
              className="agency-breadcrumb-item"
            >
              {isLast || !item.href ? (
                <span
                  className="agency-breadcrumb-current"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <a className="agency-breadcrumb-link" href={item.href}>
                  {item.label}
                </a>
              )}
              {!isLast ? (
                <span
                  className="agency-breadcrumb-separator"
                  aria-hidden="true"
                >
                  {separator}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
