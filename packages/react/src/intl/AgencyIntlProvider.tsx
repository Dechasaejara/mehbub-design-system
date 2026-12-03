"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { enMessages } from "./messages/en.js";
import { mergeLocaleCatalog } from "./merge.js";
import { formatMessage, translate } from "./translate.js";
import { formatStatusLabel } from "./status-label.js";
import type {
  AgencyMessageKey,
  AgencyMessages,
  DeepPartialAgencyMessages,
} from "./types.js";

export type AgencyIntlContextValue = {
  locale: string;
  messages: AgencyMessages;
  t: (
    key: AgencyMessageKey | string,
    vars?: Record<string, string | number>,
  ) => string;
  formatMessage: (
    template: string,
    vars?: Record<string, string | number>,
  ) => string;
  getStatusLabel: (status?: string | null) => string;
};

const AgencyIntlContext = createContext<AgencyIntlContextValue>({
  locale: "en",
  messages: enMessages,
  t: (key, vars) => translate(enMessages, enMessages, key, vars),
  formatMessage,
  getStatusLabel: formatStatusLabel,
});

export function AgencyIntlProvider({
  locale = "en",
  messages: localePatches,
  getStatusLabel,
  children,
}: {
  locale?: string;
  messages?: Record<string, DeepPartialAgencyMessages | undefined>;
  getStatusLabel?: (status?: string | null) => string;
  children: ReactNode;
}) {
  const catalog = useMemo(
    () => mergeLocaleCatalog(enMessages, localePatches ?? {}),
    [localePatches],
  );
  const activeMessages = catalog[locale] ?? catalog.en ?? enMessages;

  const t = useCallback(
    (key: AgencyMessageKey | string, vars?: Record<string, string | number>) =>
      translate(activeMessages, enMessages, key, vars),
    [activeMessages],
  );

  const resolveStatusLabel = useCallback(
    (status?: string | null) => {
      if (getStatusLabel) return getStatusLabel(status);
      return formatStatusLabel(status);
    },
    [getStatusLabel],
  );

  const value = useMemo<AgencyIntlContextValue>(
    () => ({
      locale,
      messages: activeMessages,
      t,
      formatMessage,
      getStatusLabel: resolveStatusLabel,
    }),
    [locale, activeMessages, t, resolveStatusLabel],
  );

  return (
    <AgencyIntlContext.Provider value={value}>
      {children}
    </AgencyIntlContext.Provider>
  );
}

export function useAgencyIntl() {
  return useContext(AgencyIntlContext);
}

export function defineAgencyMessages<T extends DeepPartialAgencyMessages>(
  messages: T,
): T {
  return messages;
}
