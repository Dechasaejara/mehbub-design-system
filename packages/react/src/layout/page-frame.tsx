import type { ReactNode } from "react";
import { Inline } from "../components/inline.js";
import { Stack } from "../components/stack.js";
import { PageCanvas } from "./page-canvas.js";
import { LeadText, PageTitle } from "./typography.js";

export function PageFrame({
  title,
  description,
  meta,
  actions,
  children,
  compact,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <PageCanvas compact={compact} className={className}>
      <header className="agency-page-frame-header">
        <Inline
          justify="between"
          align="start"
          className="agency-page-frame-head-row"
        >
          <Stack gap={2} className="agency-page-frame-copy">
            <PageTitle>{title}</PageTitle>
            {description ? <LeadText>{description}</LeadText> : null}
            {meta ? (
              <p className="agency-caption-text agency-page-frame-meta">
                {meta}
              </p>
            ) : null}
          </Stack>
          {actions ? (
            <div className="agency-page-frame-actions">{actions}</div>
          ) : null}
        </Inline>
      </header>
      <main className="agency-page-frame-main">{children}</main>
    </PageCanvas>
  );
}
