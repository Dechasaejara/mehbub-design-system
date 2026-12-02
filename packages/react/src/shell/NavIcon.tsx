import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  overview: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10.5V20h4v-6h4v6h4v-9.5" />
    </>
  ),
  product: (
    <>
      <path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3z" />
      <path d="M12 3v18M4.5 7.5 12 12l7.5-4.5" />
    </>
  ),
  inventory: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <path d="M8 7v10" />
    </>
  ),
  line: <path d="M4 16l5-5 4 3 7-8" />,
  record: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 9h8M8 12h8M8 15h5" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <path d="M10 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.2 2.8 7.4 7 9 4.2-1.6 7-4.8 7-9V6l-7-3z" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5z" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  chevron: <path d="M9 6l6 6-6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  collapse: (
    <>
      <path d="M15 6l-6 6 6 6" />
      <path d="M5 5v14" />
    </>
  ),
  expand: (
    <>
      <path d="M9 6l6 6-6 6" />
      <path d="M19 5v14" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
};

export function NavIcon({
  name,
  className = "agency-nav-icon",
}: {
  name?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {ICONS[name ?? "overview"] ?? ICONS.overview}
    </svg>
  );
}
