"use client";

import { Children, type ReactNode } from "react";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";
import { DetailPanel } from "./detail-layout.js";

export const lifecycleFormClass = "lifecycle-form";

export function LifecycleNextStep({ children }: { children: ReactNode }) {
  return <div className="lifecycle-next-step">{children}</div>;
}

export function WorkflowStack({ children }: { children: ReactNode }) {
  return <div className="detail-workflow-stack">{children}</div>;
}

function visibleChildren(children: ReactNode) {
  return Children.toArray(children).filter((child) => {
    if (child === null || child === undefined) return false;
    if (typeof child === "boolean") return false;
    return true;
  });
}

export type LifecycleAsideProps = {
  locale?: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  emptyMessage?: ReactNode;
  children?: ReactNode;
};

export function LifecycleAside({
  title,
  description,
  icon,
  emptyMessage,
  children,
}: LifecycleAsideProps) {
  const intl = useAgencyIntl();
  const items = visibleChildren(children);

  return (
    <DetailPanel
      title={title}
      description={description}
      icon={icon}
      tone="aside"
    >
      {items.length > 0 ? (
        <WorkflowStack>{items}</WorkflowStack>
      ) : (
        <p className="detail-empty">
          {emptyMessage ?? intl.t("admin.noLifecycleActions")}
        </p>
      )}
    </DetailPanel>
  );
}
