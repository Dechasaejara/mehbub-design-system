"use client";

import React from "react";
import { cx } from "@dechasaejara/utils";

export type FileUploadProps = {
  label?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFilesChange?: (files: File[]) => void;
  className?: string;
  id?: string;
};

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  function FileUpload(
    {
      label = "Choose a file",
      hint,
      accept,
      multiple = false,
      disabled = false,
      onFilesChange,
      className,
      id,
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const [drag, setDrag] = React.useState(false);
    const [names, setNames] = React.useState<string[]>([]);

    const applyFiles = (list: FileList | null) => {
      const files = list ? Array.from(list) : [];
      setNames(files.map((file) => file.name));
      onFilesChange?.(files);
    };

    return (
      <div className={cx("agency-file-upload", className)}>
        <label
          className="agency-file-upload-dropzone"
          htmlFor={inputId}
          data-drag={drag ? "true" : undefined}
          data-disabled={disabled ? "true" : undefined}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDrag(false);
            if (!disabled) applyFiles(event.dataTransfer.files);
          }}
        >
          <span>{names.length ? names.join(", ") : label}</span>
          {hint ? (
            <span id={hintId} className="agency-muted">
              {hint}
            </span>
          ) : null}
          <input
            ref={ref}
            id={inputId}
            className="agency-file-upload-input"
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            aria-describedby={hint ? hintId : undefined}
            onChange={(event) => applyFiles(event.target.files)}
          />
        </label>
      </div>
    );
  },
);
