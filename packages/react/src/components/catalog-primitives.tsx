"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { cx } from "@dechasaejara/utils";
import { Avatar } from "./avatar.js";
import { Button } from "./button.js";

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  label?: string;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup({ label, className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cx("agency-button-group", className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);

export type ToggleProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange"
> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  function Toggle(
    {
      pressed,
      defaultPressed = false,
      onPressedChange,
      className,
      onClick,
      children,
      ...props
    },
    ref,
  ) {
    const [uncontrolled, setUncontrolled] = useState(defaultPressed);
    const isPressed = pressed ?? uncontrolled;
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isPressed}
        className={cx("agency-toggle", className)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          const next = !isPressed;
          if (pressed === undefined) setUncontrolled(next);
          onPressedChange?.(next);
        }}
        {...props}
      >
        {children}
      </button>
    );
  },
);

export type ToggleGroupOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type ToggleGroupProps = {
  label: string;
  options: ToggleGroupOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function ToggleGroup({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
}: ToggleGroupProps) {
  const [uncontrolled, setUncontrolled] = useState(
    defaultValue ?? options[0]?.value ?? "",
  );
  const current = value ?? uncontrolled;
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("agency-toggle-group", className)}
    >
      {options.map((option) => {
        const selected = option.value === current;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={option.disabled}
            className="agency-toggle"
            onClick={() => {
              if (value === undefined) setUncontrolled(option.value);
              onValueChange?.(option.value);
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export type CopyButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value: string;
  copiedLabel?: string;
};

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  function CopyButton(
    { value, copiedLabel = "Copied", children = "Copy", className, ...props },
    ref,
  ) {
    const [copied, setCopied] = useState(false);
    return (
      <Button
        ref={ref}
        type="button"
        variant="outline"
        className={cx("agency-copy-button", className)}
        {...props}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
          } catch {
            const area = document.createElement("textarea");
            area.value = value;
            document.body.append(area);
            area.select();
            document.execCommand("copy");
            area.remove();
          }
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        }}
      >
        {copied ? copiedLabel : children}
      </Button>
    );
  },
);

export type SegmentedControlProps = ToggleGroupProps;

export function SegmentedControl(props: SegmentedControlProps) {
  return (
    <ToggleGroup
      {...props}
      className={cx("agency-segmented", props.className)}
    />
  );
}

export type RatingProps = {
  label: string;
  value?: number;
  defaultValue?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  readOnly?: boolean;
  className?: string;
};

export function Rating({
  label,
  value,
  defaultValue = 0,
  max = 5,
  onValueChange,
  readOnly = false,
  className,
}: RatingProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("agency-rating", className)}
    >
      {Array.from({ length: max }, (_, index) => {
        const score = index + 1;
        return (
          <button
            key={score}
            type="button"
            role="radio"
            aria-checked={current === score}
            aria-label={`${score} of ${max}`}
            disabled={readOnly}
            className="agency-rating-star"
            data-filled={score <= current ? "true" : "false"}
            onClick={() => {
              if (value === undefined) setUncontrolled(score);
              onValueChange?.(score);
            }}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export type OtpInputProps = {
  label: string;
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

export function OtpInput({
  label,
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  disabled,
  className,
}: OtpInputProps) {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = (value ?? uncontrolled).slice(0, length);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const commit = (next: string) => {
    const clipped = next.replace(/\s/g, "").slice(0, length);
    if (value === undefined) setUncontrolled(clipped);
    onValueChange?.(clipped);
  };

  return (
    <div className={cx("agency-otp", className)}>
      <span id={id} className="agency-otp-label">
        {label}
      </span>
      <div
        className="agency-otp-cells"
        role="group"
        aria-labelledby={id}
        onPaste={(event) => {
          event.preventDefault();
          commit(event.clipboardData.getData("text"));
        }}
      >
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(node) => {
              refs.current[index] = node;
            }}
            className="agency-otp-cell agency-input"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            disabled={disabled}
            aria-label={`${label} digit ${index + 1}`}
            value={current[index] ?? ""}
            onChange={(event) => {
              const digit = event.target.value.slice(-1);
              const chars = current.padEnd(length, " ").split("");
              chars[index] = digit || " ";
              commit(chars.join("").replace(/ /g, ""));
              if (digit && index < length - 1) refs.current[index + 1]?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !current[index] && index > 0) {
                refs.current[index - 1]?.focus();
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}

export type TagInputProps = {
  label: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  className?: string;
};

export function TagInput({
  label,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Add a tag",
  className,
}: TagInputProps) {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [draft, setDraft] = useState("");
  const tags = value ?? uncontrolled;

  const setTags = (next: string[]) => {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <div className={cx("agency-tag-input", className)}>
      <label htmlFor={id}>{label}</label>
      <div className="agency-tag-input-box">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="agency-tag"
            onClick={() => setTags(tags.filter((item) => item !== tag))}
          >
            {tag}
            <span aria-hidden="true"> ×</span>
            <span className="agency-visually-hidden">Remove {tag}</span>
          </button>
        ))}
        <input
          id={id}
          value={draft}
          placeholder={placeholder}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && draft.trim()) {
              event.preventDefault();
              const next = draft.trim();
              if (!tags.includes(next)) setTags([...tags, next]);
              setDraft("");
            }
            if (event.key === "Backspace" && !draft && tags.length) {
              setTags(tags.slice(0, -1));
            }
          }}
        />
      </div>
    </div>
  );
}

export type ColorFieldProps = {
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function ColorField({
  label,
  value,
  defaultValue = "#6d35e0",
  onValueChange,
  className,
}: ColorFieldProps) {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;
  return (
    <div className={cx("agency-color-field", className)}>
      <label htmlFor={id}>{label}</label>
      <div className="agency-color-field-row">
        <input
          id={id}
          type="color"
          className="agency-color-field-input"
          value={current}
          onChange={(event) => {
            if (value === undefined) setUncontrolled(event.target.value);
            onValueChange?.(event.target.value);
          }}
        />
        <span>{current}</span>
      </div>
    </div>
  );
}

export type StepperStep = {
  id: string;
  label: string;
  description?: string;
};

export type StepperProps = {
  label: string;
  steps: StepperStep[];
  current: number;
  className?: string;
};

export function Stepper({ label, steps, current, className }: StepperProps) {
  return (
    <ol className={cx("agency-stepper", className)} aria-label={label}>
      {steps.map((step, index) => {
        const state =
          index < current ? "complete" : index === current ? "current" : "todo";
        return (
          <li
            key={step.id}
            data-state={state}
            aria-current={state === "current" ? "step" : undefined}
          >
            <span className="agency-stepper-index">{index + 1}</span>
            <span>
              <strong>{step.label}</strong>
              {step.description ? <small>{step.description}</small> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export type BackToTopProps = {
  label?: string;
  threshold?: number;
  className?: string;
};

export function BackToTop({
  label = "Back to top",
  threshold = 240,
  className,
}: BackToTopProps) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  if (!visible) return null;
  return (
    <Button
      type="button"
      className={cx("agency-back-to-top", className)}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      {label}
    </Button>
  );
}

export type PopoverProps = {
  trigger: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function Popover({ trigger, title, children, className }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx("agency-popover", className)}>
      <span onClick={() => setOpen((value) => !value)}>{trigger}</span>
      {open ? (
        <div
          role="dialog"
          aria-labelledby={titleId}
          className="agency-popover-panel"
        >
          <strong id={titleId}>{title}</strong>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export type HoverCardProps = {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function HoverCard({ trigger, children, className }: HoverCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className={cx("agency-hover-card", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {trigger}
      {open ? (
        <span role="tooltip" className="agency-hover-card-panel">
          {children}
        </span>
      ) : null}
    </span>
  );
}

export type BannerProps = React.HTMLAttributes<HTMLDivElement> & {
  title: string;
  tone?: "info" | "success" | "warning" | "danger";
  action?: React.ReactNode;
};

export const Banner = React.forwardRef<HTMLDivElement, BannerProps>(
  function Banner(
    { title, tone = "info", action, children, className, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="status"
        data-tone={tone}
        className={cx("agency-banner", className)}
        {...props}
      >
        <div>
          <strong>{title}</strong>
          {children ? <p>{children}</p> : null}
        </div>
        {action}
      </div>
    );
  },
);

export type MeterProps = {
  label: string;
  value: number;
  min?: number;
  max?: number;
  className?: string;
};

export function Meter({
  label,
  value,
  min = 0,
  max = 100,
  className,
}: MeterProps) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <div className={cx("agency-meter", className)}>
      <div className="agency-meter-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        className="agency-meter-track"
      >
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export type CircularProgressProps = {
  label: string;
  value: number;
  size?: number;
  className?: string;
};

export function CircularProgress({
  label,
  value,
  size = 64,
  className,
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = 18;
  const circ = 2 * Math.PI * radius;
  return (
    <div
      className={cx("agency-circular-progress", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={radius} className="agency-circular-track" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          className="agency-circular-value"
          strokeDasharray={circ}
          strokeDashoffset={circ - (clamped / 100) * circ}
        />
      </svg>
      <span>{clamped}%</span>
    </div>
  );
}

export type KbdProps = React.HTMLAttributes<HTMLElement>;

export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={cx("agency-kbd", className)} {...props} />;
}

export type CodeBlockProps = {
  code: string;
  label?: string;
  className?: string;
};

export function CodeBlock({
  code,
  label = "Code sample",
  className,
}: CodeBlockProps) {
  return (
    <figure className={cx("agency-code-block", className)}>
      <figcaption>
        <span>{label}</span>
        <CopyButton value={code} />
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

export type DescriptionListItem = {
  term: string;
  detail: React.ReactNode;
};

export type DescriptionListProps = {
  items: DescriptionListItem[];
  className?: string;
};

export function DescriptionList({ items, className }: DescriptionListProps) {
  return (
    <dl className={cx("agency-description-list", className)}>
      {items.map((item) => (
        <div key={item.term}>
          <dt>{item.term}</dt>
          <dd>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export type TimelineItem = {
  id: string;
  title: string;
  meta?: string;
};

export type TimelineProps = {
  label: string;
  items: TimelineItem[];
  className?: string;
};

export function Timeline({ label, items, className }: TimelineProps) {
  return (
    <ol className={cx("agency-timeline", className)} aria-label={label}>
      {items.map((item) => (
        <li key={item.id}>
          <strong>{item.title}</strong>
          {item.meta ? <span>{item.meta}</span> : null}
        </li>
      ))}
    </ol>
  );
}

export type AvatarGroupProps = {
  label: string;
  people: Array<{ name: string; src?: string }>;
  max?: number;
  className?: string;
};

export function AvatarGroup({
  label,
  people,
  max = 4,
  className,
}: AvatarGroupProps) {
  const visible = people.slice(0, max);
  const extra = people.length - visible.length;
  return (
    <div
      className={cx("agency-avatar-group", className)}
      role="group"
      aria-label={label}
    >
      {visible.map((person) => (
        <Avatar
          key={person.name}
          name={person.name}
          src={person.src}
          size="sm"
        />
      ))}
      {extra > 0 ? (
        <span className="agency-avatar-group-extra">+{extra}</span>
      ) : null}
    </div>
  );
}

export type StatProps = {
  label: string;
  value: React.ReactNode;
  delta?: string;
  tone?: "up" | "down" | "neutral";
  className?: string;
};

export function Stat({
  label,
  value,
  delta,
  tone = "neutral",
  className,
}: StatProps) {
  return (
    <div className={cx("agency-stat", className)} data-tone={tone}>
      <span>{label}</span>
      <strong>{value}</strong>
      {delta ? <em>{delta}</em> : null}
    </div>
  );
}

export type CollapsibleProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

export function Collapsible({
  title,
  children,
  defaultOpen = false,
  className,
}: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <div className={cx("agency-collapsible", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {title}
      </button>
      <div id={panelId} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export type AspectRatioProps = React.HTMLAttributes<HTMLDivElement> & {
  ratio?: number;
};

export function AspectRatio({
  ratio = 16 / 9,
  className,
  children,
  style,
  ...props
}: AspectRatioProps) {
  return (
    <div
      className={cx("agency-aspect-ratio", className)}
      style={{ ...style, aspectRatio: String(ratio) }}
      {...props}
    >
      {children}
    </div>
  );
}

export type ScrollAreaProps = React.HTMLAttributes<HTMLDivElement> & {
  label: string;
  maxHeight?: number | string;
};

export function ScrollArea({
  label,
  maxHeight = 160,
  className,
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cx("agency-scroll-area", className)}
      style={{ maxHeight }}
      {...props}
    >
      {children}
    </div>
  );
}

export const catalogPrimitiveNames = [
  "ButtonGroup",
  "Toggle",
  "ToggleGroup",
  "CopyButton",
  "SegmentedControl",
  "Rating",
  "OtpInput",
  "TagInput",
  "ColorField",
  "Stepper",
  "BackToTop",
  "Popover",
  "HoverCard",
  "Banner",
  "Meter",
  "CircularProgress",
  "Kbd",
  "CodeBlock",
  "DescriptionList",
  "Timeline",
  "AvatarGroup",
  "Stat",
  "Collapsible",
  "AspectRatio",
  "ScrollArea",
] as const;
