"use client";

import React from "react";
import { createPortal } from "react-dom";
import { cx } from "@dechasaejara/utils";
import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type SelectVariant = "default" | "filled" | "subtle";
export type SelectSize = "sm" | "md" | "lg";

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
  /** Extra terms used only for searchable filtering — never rendered. */
  searchText?: string;
  disabled?: boolean;
};

export type SelectClassNames = {
  root?: string;
  label?: string;
  trigger?: string;
  popover?: string;
  search?: string;
  listbox?: string;
  option?: string;
  hint?: string;
  error?: string;
};

export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: SelectVariant;
  size?: SelectSize;
  label?: string;
  optional?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  hint?: string;
  error?: string;
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
  classNames?: SelectClassNames;
};

type PopoverCoords = {
  top: number;
  left: number;
  width: number;
};

function resolvePortalHost(trigger: HTMLElement | null): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return (
    trigger?.closest("dialog") ??
    document.querySelector<HTMLElement>(".agency-root") ??
    document.body
  );
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  function Select(
    {
      options,
      value,
      defaultValue = "",
      onValueChange,
      variant = "default",
      size = "md",
      label,
      optional = false,
      placeholder,
      searchPlaceholder,
      emptyText,
      hint,
      error,
      searchable = false,
      clearable = false,
      disabled = false,
      required = false,
      name,
      id,
      className,
      classNames,
    },
    ref,
  ) {
    const intl = useAgencyIntl();
    const generatedId = React.useId();
    const triggerId = id ?? generatedId;
    const labelId = `${triggerId}-label`;
    const listboxId = `${triggerId}-listbox`;
    const hintId = `${triggerId}-hint`;
    const errorId = `${triggerId}-error`;

    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const current = value ?? uncontrolled;
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [activeIndex, setActiveIndex] = React.useState<number>(-1);
    const [coords, setCoords] = React.useState<PopoverCoords | null>(null);
    const [portalHost, setPortalHost] = React.useState<HTMLElement | null>(
      null,
    );

    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const popoverRef = React.useRef<HTMLDivElement | null>(null);
    const searchRef = React.useRef<HTMLInputElement | null>(null);
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    React.useImperativeHandle(
      ref,
      () => triggerRef.current as HTMLButtonElement,
    );

    const selectedOption = options.find((opt) => opt.value === current);

    const filtered = React.useMemo(() => {
      if (!searchable || !query.trim()) return options;
      const q = query.trim().toLowerCase();
      return options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(q) ||
          opt.description?.toLowerCase().includes(q) ||
          opt.searchText?.toLowerCase().includes(q),
      );
    }, [options, searchable, query]);

    const selectValue = React.useCallback(
      (next: string) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
        setOpen(false);
        setQuery("");
        triggerRef.current?.focus();
      },
      [value, onValueChange],
    );

    const updateCoords = React.useCallback(() => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
      });
      setPortalHost(resolvePortalHost(trigger));
    }, []);

    React.useEffect(() => {
      if (!open) {
        setCoords(null);
        return;
      }
      updateCoords();
      const onReposition = () => updateCoords();
      window.addEventListener("resize", onReposition);
      document.addEventListener("scroll", onReposition, true);
      return () => {
        window.removeEventListener("resize", onReposition);
        document.removeEventListener("scroll", onReposition, true);
      };
    }, [open, updateCoords]);

    React.useEffect(() => {
      if (!open) return;
      const onPointerDown = (event: MouseEvent) => {
        const target = event.target as Node;
        if (
          rootRef.current?.contains(target) ||
          popoverRef.current?.contains(target)
        ) {
          return;
        }
        setOpen(false);
        setQuery("");
      };
      document.addEventListener("mousedown", onPointerDown);
      return () => document.removeEventListener("mousedown", onPointerDown);
    }, [open]);

    React.useEffect(() => {
      if (open && searchable) {
        searchRef.current?.focus();
      }
      if (open) {
        const idx = filtered.findIndex(
          (o) => o.value === current && !o.disabled,
        );
        setActiveIndex(idx >= 0 ? idx : filtered.findIndex((o) => !o.disabled));
      }
    }, [open, searchable, filtered, current]);

    const moveActive = (delta: number) => {
      if (filtered.length === 0) return;
      let idx = activeIndex;
      for (let step = 0; step < filtered.length; step++) {
        idx = (idx + delta + filtered.length) % filtered.length;
        if (!filtered[idx]?.disabled) {
          setActiveIndex(idx);
          return;
        }
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (disabled) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        triggerRef.current?.focus();
        return;
      }
      if (!open) {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
          event.preventDefault();
          setOpen(true);
        }
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveActive(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveActive(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(filtered.findIndex((o) => !o.disabled));
      } else if (event.key === "End") {
        event.preventDefault();
        for (let i = filtered.length - 1; i >= 0; i--) {
          if (!filtered[i]?.disabled) {
            setActiveIndex(i);
            break;
          }
        }
      } else if (event.key === "Enter" && activeIndex >= 0) {
        event.preventDefault();
        const opt = filtered[activeIndex];
        if (opt && !opt.disabled) selectValue(opt.value);
      }
    };

    const isInvalid = Boolean(error);
    const describedBy = error ? errorId : hint ? hintId : undefined;

    const popover =
      open && coords && portalHost
        ? createPortal(
            <div
              ref={popoverRef}
              className={cx(
                "agency-select-popover",
                "agency-select-popover--portal",
                classNames?.popover,
              )}
              data-design-style={
                triggerRef.current
                  ?.closest(".agency-root")
                  ?.getAttribute("data-design-style") ??
                document.documentElement.dataset.designStyle ??
                undefined
              }
              style={{
                top: coords.top,
                left: coords.left,
                width: coords.width,
              }}
            >
              {searchable ? (
                <div className="agency-select-search-wrap">
                  <input
                    ref={searchRef}
                    type="search"
                    className={cx("agency-select-search", classNames?.search)}
                    value={query}
                    placeholder={
                      searchPlaceholder ?? intl.t("common.searchOptions")
                    }
                    aria-label={
                      searchPlaceholder ?? intl.t("common.searchOptions")
                    }
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActiveIndex(0);
                    }}
                  />
                </div>
              ) : null}
              <div
                id={listboxId}
                role="listbox"
                aria-labelledby={label ? labelId : undefined}
                className={cx("agency-select-listbox", classNames?.listbox)}
              >
                {filtered.length === 0 ? (
                  <div className="agency-select-empty">
                    {emptyText ?? intl.t("common.noOptions")}
                  </div>
                ) : (
                  filtered.map((opt, index) => {
                    const isSelected = opt.value === current;
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={opt.value}
                        role="option"
                        aria-selected={isSelected}
                        aria-disabled={opt.disabled ? true : undefined}
                        className={cx(
                          "agency-select-option",
                          isSelected && "agency-select-option--selected",
                          isActive && "agency-select-option--active",
                          opt.disabled && "agency-select-option--disabled",
                          classNames?.option,
                        )}
                        onMouseEnter={() =>
                          !opt.disabled && setActiveIndex(index)
                        }
                        onMouseDown={(event) => {
                          event.preventDefault();
                          if (!opt.disabled) selectValue(opt.value);
                        }}
                      >
                        <span className="agency-select-option-copy">
                          <span className="agency-select-option-label">
                            {opt.label}
                          </span>
                          {opt.description ? (
                            <span className="agency-select-option-description">
                              {opt.description}
                            </span>
                          ) : null}
                        </span>
                        {isSelected ? (
                          <svg
                            className="agency-select-check"
                            viewBox="0 0 16 16"
                            width="14"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                          </svg>
                        ) : null}
                      </div>
                    );
                  })
                )}
              </div>
            </div>,
            portalHost,
          )
        : null;

    return (
      <div
        ref={rootRef}
        className={cx(
          "agency-field",
          "agency-select-field",
          className,
          classNames?.root,
        )}
        data-variant={variant}
        data-size={size}
        data-state={open ? "open" : "closed"}
        data-invalid={isInvalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        onKeyDown={handleKeyDown}
      >
        {label ? (
          <label
            id={labelId}
            className={cx("agency-label", classNames?.label)}
            htmlFor={triggerId}
          >
            {label}
            {optional ? (
              <span className="agency-label-optional">(optional)</span>
            ) : null}
          </label>
        ) : null}
        {name ? <input type="hidden" name={name} value={current} /> : null}
        <div className="agency-select-control">
          <button
            ref={triggerRef}
            id={triggerId}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-haspopup="listbox"
            aria-labelledby={label ? labelId : undefined}
            aria-invalid={isInvalid ? true : undefined}
            aria-required={required ? true : undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            className={cx(
              "agency-select-trigger",
              `agency-select-trigger--${variant}`,
              `agency-select-trigger--${size}`,
              open && "agency-select-trigger--open",
              classNames?.trigger,
            )}
            onClick={() => !disabled && setOpen((prev) => !prev)}
          >
            <span
              className={cx(
                "agency-select-value",
                !selectedOption && "agency-select-placeholder",
              )}
            >
              {selectedOption
                ? selectedOption.label
                : (placeholder ?? intl.t("common.selectOption"))}
            </span>
            <span className="agency-select-indicators">
              {clearable && current && !disabled ? (
                <span
                  role="button"
                  tabIndex={0}
                  className="agency-select-clear"
                  aria-label={intl.t("common.clear")}
                  onClick={(event) => {
                    event.stopPropagation();
                    selectValue("");
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.stopPropagation();
                      selectValue("");
                    }
                  }}
                >
                  <svg
                    viewBox="0 0 12 12"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </span>
              ) : null}
              <svg
                className={cx(
                  "agency-select-chevron",
                  open && "agency-select-chevron--open",
                )}
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6l4 4 4-4" />
              </svg>
            </span>
          </button>
          {popover}
        </div>
        {error ? (
          <span
            id={errorId}
            role="alert"
            className={cx("agency-field-error", classNames?.error)}
          >
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className={cx("agency-muted", classNames?.hint)}>
            {hint}
          </span>
        ) : null}
      </div>
    );
  },
);

export type ComboboxProps = Omit<SelectProps, "searchable">;

export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  function Combobox(props, ref) {
    return <Select ref={ref} searchable {...props} />;
  },
);
