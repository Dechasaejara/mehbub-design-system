import type { AgencyMessages } from "./types.js";

export function lookupMessage(
  messages: AgencyMessages,
  key: string,
): string | undefined {
  let current: unknown = messages;
  for (const part of key.split(".")) {
    if (!current || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : undefined;
}

export function formatMessage(
  template: string,
  vars?: Record<string, string | number>,
): string {
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template,
  );
}

export function translate(
  messages: AgencyMessages,
  fallback: AgencyMessages,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const raw =
    lookupMessage(messages, key) ?? lookupMessage(fallback, key) ?? key;
  return formatMessage(raw, vars);
}
