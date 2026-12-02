"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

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
    <span
      className={cx("agency-tooltip", `agency-tooltip--${side}`, className)}
    >
      {child}
      <span id={tipId} role="tooltip" className="agency-tooltip-content">
        {content}
      </span>
    </span>
  );
}
