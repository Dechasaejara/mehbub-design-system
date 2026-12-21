"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";
import {
  Dialog,
  DialogContent,
  type DialogClassNames,
} from "./dialog.js";
import { Button } from "../components/button.js";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type ConfirmDialogClassNames = DialogClassNames & {
  confirm?: string;
  cancel?: string;
};

export type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Destructive confirm styling for delete/suspend flows. */
  variant?: "default" | "destructive";
  loading?: boolean;
  confirmDisabled?: boolean;
  onConfirm: () => void | Promise<void>;
  className?: string;
  classNames?: ConfirmDialogClassNames;
  children?: React.ReactNode;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = "default",
  loading = false,
  confirmDisabled = false,
  onConfirm,
  className,
  classNames,
  children,
}: ConfirmDialogProps) {
  const intl = useAgencyIntl();

  const handleConfirm = () => {
    if (loading || confirmDisabled) return;
    void onConfirm();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="sm"
        title={title}
        description={description}
        className={cx("agency-confirm-dialog", className)}
        classNames={classNames}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              className={classNames?.cancel}
              onClick={() => onOpenChange(false)}
            >
              {cancelLabel ?? intl.t("common.cancel")}
            </Button>
            <Button
              type="button"
              variant={variant === "destructive" ? "destructive" : "primary"}
              loading={loading}
              disabled={confirmDisabled}
              className={classNames?.confirm}
              onClick={handleConfirm}
            >
              {confirmLabel ?? intl.t("common.confirm")}
            </Button>
          </>
        }
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
