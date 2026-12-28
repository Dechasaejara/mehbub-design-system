"use client";

import { useEffect, useRef } from "react";
import { useToast } from "../interactive/toast.js";

export type ActionFeedbackState = {
  ok?: boolean;
  success?: boolean;
  error?: string | null;
  message?: string | null;
};

export type ActionFeedbackProps = {
  locale?: string;
  pending: boolean;
  state: ActionFeedbackState;
  successMessage?: string;
  pendingMessage?: string;
};

/** Mutation / workflow feedback — errors and success via toast only. */
export function ActionFeedback({
  pending,
  state,
  successMessage,
}: ActionFeedbackProps) {
  const { toast } = useToast();
  const wasPending = useRef(pending);

  useEffect(() => {
    const settled = wasPending.current && !pending;
    wasPending.current = pending;
    if (!settled) return;

    if (state.error) {
      toast({ title: state.error, tone: "danger" });
      return;
    }

    const succeeded =
      state.ok === true || state.success === true || !state.error;
    const title = successMessage ?? state.message;
    if (succeeded && title) {
      toast({ title, tone: "success" });
    }
  }, [pending, state, successMessage, toast]);

  return null;
}
