"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import {
  Dialog,
  DialogContent,
  type DialogClassNames,
  type DialogSize,
} from "./dialog.js";
import { Button } from "../components/button.js";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type FormModalClassNames = DialogClassNames & {
  form?: string;
  error?: string;
};

export type FormModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  size?: DialogSize;
  submitLabel?: string;
  cancelLabel?: string;
  submitVariant?: "primary" | "destructive";
  submitting?: boolean;
  submitDisabled?: boolean;
  error?: string;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
  className?: string;
  classNames?: FormModalClassNames;
  children: React.ReactNode;
};

export function FormModal({
  open,
  onOpenChange,
  title,
  description,
  size = "md",
  submitLabel,
  cancelLabel,
  submitVariant = "primary",
  submitting = false,
  submitDisabled = false,
  error,
  onSubmit,
  className,
  classNames,
  children,
}: FormModalProps) {
  const intl = useAgencyIntl();
  const formId = React.useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || submitDisabled) return;
    void onSubmit(event);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size={size}
        title={title}
        description={description}
        className={cx("agency-form-modal", className)}
        classNames={classNames}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              disabled={submitting}
              onClick={() => onOpenChange(false)}
            >
              {cancelLabel ?? intl.t("common.cancel")}
            </Button>
            <Button
              type="submit"
              form={formId}
              variant={submitVariant}
              loading={submitting}
              disabled={submitDisabled}
            >
              {submitLabel ?? intl.t("common.save")}
            </Button>
          </>
        }
      >
        <form
          id={formId}
          className={cx("agency-form-modal-form", classNames?.form)}
          onSubmit={handleSubmit}
          noValidate
        >
          {error ? (
            <div
              className={cx("agency-form-modal-error", classNames?.error)}
              role="alert"
            >
              {error}
            </div>
          ) : null}
          {children}
        </form>
      </DialogContent>
    </Dialog>
  );
}
