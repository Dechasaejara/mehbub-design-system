"use client";

import Link from "next/link";
import { Button, CaptionText, Inline } from "@dechasaejara/react";

export function NotFoundLayout({
  code = "404",
  title,
  description,
  actionHref,
  actionLabel,
}: {
  code?: string;
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
}) {
  return (
    <div className="mehbub-status-page">
      <CaptionText className="mehbub-status-page-eyebrow">{code}</CaptionText>
      <h2 className="mehbub-status-page-title">{title}</h2>
      <p className="mehbub-status-page-copy">{description}</p>
      <Inline gap="sm">
        <Button asChild>
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/components">Browse components</Link>
        </Button>
      </Inline>
    </div>
  );
}
