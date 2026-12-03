import type { ElementType, ReactNode } from "react";
import { cx } from "@dechasaejara/utils";

type TextProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  id?: string;
  role?: string;
};

export function PageTitle({
  as: Tag = "h1",
  children,
  className,
}: TextProps<"h1">) {
  return <Tag className={cx("agency-page-title", className)}>{children}</Tag>;
}

export function SectionTitle({
  as: Tag = "h2",
  children,
  className,
}: TextProps<"h2">) {
  return (
    <Tag className={cx("agency-section-title", className)}>{children}</Tag>
  );
}

export function LeadText({
  as: Tag = "p",
  children,
  className,
}: TextProps<"p">) {
  return <Tag className={cx("agency-lead-text", className)}>{children}</Tag>;
}

export function CaptionText({
  as: Tag = "p",
  children,
  className,
  id,
  role,
}: TextProps<"p">) {
  return (
    <Tag id={id} role={role} className={cx("agency-caption-text", className)}>
      {children}
    </Tag>
  );
}

export function EyebrowText({
  as: Tag = "p",
  children,
  className,
}: TextProps<"p">) {
  return <Tag className={cx("agency-eyebrow-text", className)}>{children}</Tag>;
}
