"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

type TooltipChildProps = {
  className?: string;
  "aria-describedby"?: string;
};

export type TooltipSide = "top" | "bottom" | "left" | "right";
export type TooltipTone = "dark" | "light";

export type TooltipProps = {
  content: React.ReactNode;
  children: React.ReactElement<TooltipChildProps>;
  side?: TooltipSide;
  tone?: TooltipTone;
  className?: string;
};

export function Tooltip({
  content,
  children,
  side = "top",
  tone = "dark",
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
      className={cx(
        "agency-tooltip",
        `agency-tooltip--${side}`,
        `agency-tooltip--${tone}`,
        className,
      )}
      data-side={side}
      data-tone={tone}
    >
      {child}
      <span id={tipId} role="tooltip" className="agency-tooltip-content">
        {content}
      </span>
    </span>
  );
}
