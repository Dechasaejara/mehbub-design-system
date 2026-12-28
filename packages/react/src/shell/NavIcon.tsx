import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  overview: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10.5V20h4v-6h4v6h4v-9.5" />
    </>
  ),
  org: (
    <>
      <path d="M4 21V7h10v14H4z" />
      <path d="M14 11h6v10h-6" />
      <path d="M7 11h2M7 15h2M7 19h2M11 11h2M11 15h2M11 19h2" />
    </>
  ),
  facility: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V9l7-5 7 5v12" />
      <path d="M10 21v-6h4v6" />
      <path d="M9 12h.01M15 12h.01" />
    </>
  ),
  stamp: (
    <>
      <path d="M12 3a5 5 0 0 1 3 9.1V14H9v-1.9A5 5 0 0 1 12 3z" />
      <path d="M8 17h8v4H8z" />
    </>
  ),
  license: (
    <>
      <path d="M7 3h8l4 4v14H7V3z" />
      <path d="M15 3v4h4M9 13h6M9 17h4" />
    </>
  ),
  uid: (
    <>
      <path d="M5 7V5h2M17 5h2v2M19 17v2h-2M7 19H5v-2" />
      <path d="M8 12h8M12 8v8" />
    </>
  ),
  audit: (
    <>
      <path d="M8 4h8v3H8z" />
      <path d="M6 7h12v13H6z" />
      <path d="M9 12h6M9 16h4" />
    </>
  ),
  ref: <path d="M5 4h11a2 2 0 0 1 2 2v15l-7-3-7 3V6a2 2 0 0 1 2-2z" />,
  report: (
    <>
      <path d="M5 19V10M10 19V5M15 19v-6" />
      <path d="M4 19h16" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  product: (
    <>
      <path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3z" />
      <path d="M12 3v18M4.5 7.5 12 12l7.5-4.5" />
    </>
  ),
  box: (
    <>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </>
  ),
  inventory: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <path d="M8 7v10" />
    </>
  ),
  line: <path d="M4 16l5-5 4 3 7-8" />,
  chart: <path d="M4 19V9M10 19V5M16 19v-7M22 19V11" />,
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </>
  ),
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
  palette: (
    <>
      <path d="M12 22a10 10 0 1 1 10-10c0 2.2-1.8 3-3 3h-1.2a2 2 0 0 0-1.8 3 2.2 2.2 0 0 1-2 2Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="11" cy="7.5" r="1" />
      <circle cx="14.5" cy="9" r="1" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="m6.5 6.5 2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 8h10M18 8h2M4 16h2M10 16h10" />
      <circle cx="16" cy="8" r="2" />
      <circle cx="8" cy="16" r="2" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
    </>
  ),
  tag: (
    <>
      <path d="M12 2H3v9l9.5 9.5a2 2 0 0 0 2.8 0L20.5 15a2 2 0 0 0 0-2.8Z" />
      <circle cx="7.5" cy="7.5" r="1" />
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
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </>
  ),
  check: <path d="M5 12.5 10 17l9-10" />,
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.2-5.5" />
      <path d="M20 5v5h-5" />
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
