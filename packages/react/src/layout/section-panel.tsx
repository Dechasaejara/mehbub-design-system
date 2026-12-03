import type { ReactNode } from "react";
import { cx } from "@dechasaejara/utils";
import { Card } from "../components/card.js";
import { Inline } from "../components/inline.js";
import { Stack } from "../components/stack.js";
import { CaptionText, EyebrowText, SectionTitle } from "./typography.js";

export function SectionPanel({
  title,
  description,
  eyebrow,
  actions,
  children,
  className,
  pad = true,
}: {
  title?: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  pad?: boolean;
}) {
  const hasHead = Boolean(title || description || eyebrow || actions);

  return (
    <Card className={cx(!pad && "agency-section-panel--flat", className)}>
      {hasHead ? (
        <Stack gap={3} className="agency-section-panel-head">
          <Inline
            justify="between"
            align="start"
            className="agency-section-panel-head-row"
          >
            <Stack gap={1} className="agency-section-panel-copy">
              {eyebrow ? <EyebrowText>{eyebrow}</EyebrowText> : null}
              {title ? <SectionTitle>{title}</SectionTitle> : null}
              {description ? (
                <CaptionText className="agency-section-panel-desc">
                  {description}
                </CaptionText>
              ) : null}
            </Stack>
            {actions ? (
              <div className="agency-section-panel-actions">{actions}</div>
            ) : null}
          </Inline>
        </Stack>
      ) : null}
      <div className="agency-section-panel-body">{children}</div>
    </Card>
  );
}
