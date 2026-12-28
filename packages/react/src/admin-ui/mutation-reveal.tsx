"use client";

import { useState, type ReactNode } from "react";
import { Button } from "../components/button.js";
import { useToast } from "../interactive/toast.js";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type MutationRevealProps = {
  locale?: string;
  value: string;
  expiresAt?: string;
  expiresLabel?: ReactNode;
  hint?: ReactNode;
  /** Compatibility alias — pass already-translated copy, not an i18n key. */
  hintKey?: string;
};

function formatExpiry(value: string, locale?: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
}

export function MutationReveal({
  locale,
  value,
  expiresAt,
  expiresLabel,
  hint,
  hintKey,
}: MutationRevealProps) {
  const { toast } = useToast();
  const intl = useAgencyIntl();
  const [copied, setCopied] = useState(false);
  const resolvedLocale = locale ?? intl.locale;
  const hintText = hint ?? hintKey;

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast({ title: intl.t("grid.copied"), tone: "success" });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      toast({ title: intl.t("grid.copyFailed"), tone: "danger" });
    }
  }

  return (
    <div className="mutation-reveal">
      {hintText ? <p className="mutation-reveal__hint">{hintText}</p> : null}
      {expiresLabel ? (
        <p className="mutation-reveal__expires">{expiresLabel}</p>
      ) : expiresAt ? (
        <p className="mutation-reveal__expires">
          {intl.t("admin.temporarySecretExpires", {
            when: formatExpiry(expiresAt, resolvedLocale),
          })}
        </p>
      ) : null}
      <pre className="mutation-reveal__value">{value}</pre>
      <div className="mutation-reveal__actions">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => void copy()}
        >
          {copied ? intl.t("grid.copied") : intl.t("grid.copy")}
        </Button>
      </div>
    </div>
  );
}
