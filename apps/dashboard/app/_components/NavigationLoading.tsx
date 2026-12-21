"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

const PENDING_TIMEOUT_MS = 8000;

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

function isInternalNavigationClick(event: MouseEvent) {
  if (event.defaultPrevented) return false;
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }

  const anchor = (event.target as Element | null)?.closest("a[href]");
  if (!anchor) return false;
  if (anchor.getAttribute("target") === "_blank") return false;
  if (anchor.hasAttribute("download")) return false;

  const href = anchor.getAttribute("href");
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return false;
  }

  let nextUrl: URL;
  try {
    nextUrl = new URL(href, window.location.href);
  } catch {
    return false;
  }

  if (nextUrl.origin !== window.location.origin) return false;

  const nextPath = normalizePath(nextUrl.pathname);
  const currentPath = normalizePath(window.location.pathname);
  if (nextPath === currentPath && nextUrl.search === window.location.search) {
    return false;
  }

  return true;
}

const NavigationPendingContext = createContext(false);

/** Root provider so pending state survives DashboardShell remounts on nav. */
export function NavigationPendingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setPending(false);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!isInternalNavigationClick(event)) return;
      setPending(true);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(
      () => setPending(false),
      PENDING_TIMEOUT_MS,
    );
    return () => window.clearTimeout(timer);
  }, [pending]);

  const value = useMemo(() => pending, [pending]);

  return (
    <NavigationPendingContext.Provider value={value}>
      {children}
    </NavigationPendingContext.Provider>
  );
}

export function useDashboardNavigationPending() {
  return useContext(NavigationPendingContext);
}
