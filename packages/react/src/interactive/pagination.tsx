"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import { Button } from "../components/button.js";

export type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  className?: string;
  previousLabel?: string;
  nextLabel?: string;
};

export function Pagination({
  page,
  pageCount,
  onPageChange,
  className,
  previousLabel = "Previous",
  nextLabel = "Next",
}: PaginationProps) {
  const safeCount = Math.max(1, pageCount);
  const current = Math.min(Math.max(1, page), safeCount);
  const pages = Array.from({ length: safeCount }, (_, index) => index + 1);

  return (
    <nav
      className={cx("agency-pagination", className)}
      aria-label="Pagination"
      data-page={current}
    >
      <Button
        variant="outline"
        size="sm"
        disabled={current <= 1}
        onClick={() => onPageChange(current - 1)}
      >
        {previousLabel}
      </Button>
      {pages.map((item) => (
        <Button
          key={item}
          variant={item === current ? "primary" : "outline"}
          size="sm"
          aria-current={item === current ? "page" : undefined}
          aria-label={`Page ${item}`}
          onClick={() => onPageChange(item)}
        >
          {item}
        </Button>
      ))}
      <Button
        variant="outline"
        size="sm"
        disabled={current >= safeCount}
        onClick={() => onPageChange(current + 1)}
      >
        {nextLabel}
      </Button>
      <span className="agency-pagination-status">
        Page {current} of {safeCount}
      </span>
    </nav>
  );
}
