import type { ComponentType, ReactNode } from "react";
import type {
  ShellLinkComponent,
  ShellLinkProps,
} from "../shell/SidebarNavMenu.js";

export type DetailLinkProps = ShellLinkProps;
export type DetailLinkComponent = ShellLinkComponent;

export type DetailLinkRender = (props: {
  href: string;
  className?: string;
  children: ReactNode;
}) => ReactNode;

export function DefaultDetailLink({
  href,
  className,
  children,
  onClick,
  title,
  "aria-current": ariaCurrent,
}: DetailLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={onClick}
      title={title}
      aria-current={ariaCurrent}
    >
      {children}
    </a>
  );
}

export function resolveDetailLink(
  LinkComponent?: DetailLinkComponent,
  renderLink?: DetailLinkRender,
): ComponentType<DetailLinkProps> {
  if (LinkComponent) return LinkComponent;
  if (renderLink) {
    return function RenderedDetailLink({
      href,
      className,
      children,
    }: DetailLinkProps) {
      return <>{renderLink({ href, className, children })}</>;
    };
  }
  return DefaultDetailLink;
}
