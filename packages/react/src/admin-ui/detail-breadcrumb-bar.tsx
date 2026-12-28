import type { ReactNode } from "react";
import { NavIcon } from "../shell/NavIcon.js";
import {
  resolveDetailLink,
  type DetailLinkComponent,
  type DetailLinkRender,
} from "./detail-link.js";

export type DetailBreadcrumbBarProps = {
  backHref: string;
  parentLabel: string;
  currentLabel: ReactNode;
  entityCode?: string | null;
  ariaLabel: string;
  LinkComponent?: DetailLinkComponent;
  renderLink?: DetailLinkRender;
};

export function DetailBreadcrumbBar({
  backHref,
  parentLabel,
  currentLabel,
  entityCode,
  ariaLabel,
  LinkComponent,
  renderLink,
}: DetailBreadcrumbBarProps) {
  const Link = resolveDetailLink(LinkComponent, renderLink);

  return (
    <nav className="ds-detail-breadcrumb" aria-label={ariaLabel}>
      <div className="ds-detail-breadcrumb-trail">
        <Link href={backHref} className="ds-detail-breadcrumb-back">
          <NavIcon
            name="arrowLeft"
            className="ds-detail-breadcrumb-back-icon"
          />
          <span className="ds-detail-breadcrumb-parent">{parentLabel}</span>
        </Link>
        <span className="ds-detail-breadcrumb-sep" aria-hidden>
          /
        </span>
        <span className="ds-detail-breadcrumb-current">{currentLabel}</span>
      </div>
      {entityCode ? (
        <span className="ds-detail-breadcrumb-code">{entityCode}</span>
      ) : null}
    </nav>
  );
}
