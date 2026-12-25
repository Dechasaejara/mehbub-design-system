"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type EmptyStateProps = React.HTMLAttributes<HTMLDivElement> & {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
};

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  function EmptyState(
    { title, description, action, icon, className, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="status"
        className={cx("agency-empty-state", className)}
        {...props}
      >
        {icon ? (
          <span className="agency-empty-state-icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <p className="agency-empty-state-title">{title}</p>
        {description ? (
          <p className="agency-empty-state-body">{description}</p>
        ) : null}
        {action ? (
          <div className="agency-empty-state-action">{action}</div>
        ) : null}
      </div>
    );
  },
);
