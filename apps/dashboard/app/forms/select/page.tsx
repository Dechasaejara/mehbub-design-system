"use client";

import { useState, type ReactNode } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Combobox,
  Inline,
  Select,
  Stack,
  Tag,
} from "@dechasaejara/react";
import { WorkspaceRoute } from "../../_components/WorkspaceRoute";

const CHOICES = [
  { value: "1", label: "Choice 1" },
  { value: "2", label: "Choice 2" },
  { value: "3", label: "Choice 3" },
  { value: "4", label: "Choice 4" },
];

const CITIES = [
  { value: "london", label: "London" },
  { value: "manchester", label: "Manchester" },
  { value: "liverpool", label: "Liverpool" },
  { value: "paris", label: "Paris" },
  { value: "lyon", label: "Lyon" },
  { value: "marseille", label: "Marseille" },
  { value: "hamburg", label: "Hamburg" },
  { value: "munich", label: "Munich" },
  { value: "berlin", label: "Berlin" },
];

const PASS_THROUGH = [
  { value: "one", label: "one" },
  { value: "two", label: "two" },
  { value: "three", label: "three" },
];

/**
 * Mehbub Form Select studio — Choices-style demos using Mehbub Select/Combobox/Tag.
 * Reference: preview.sprukomarket.com/.../form_select.html (layout only; no Spruko assets).
 */
export default function FormSelectPage() {
  return (
    <WorkspaceRoute
      title="Form Select"
      breadcrumb={[
        { label: "Forms", href: "/forms" },
        { label: "Form Select" },
      ]}
    >
      <Stack gap="lg" className="mehbub-elements mehbub-form-select">
        <SelectDemoCard
          id="default"
          title="Default"
          description="Single-value select with a short option list."
          code={`<Select\n  label="Label"\n  placeholder="This is a placeholder"\n  options={CHOICES}\n/>`}
        >
          <Select
            label="Label"
            placeholder="This is a placeholder"
            options={CHOICES}
          />
        </SelectDemoCard>

        <SelectDemoCard
          id="multiple"
          title="Multiple Select"
          description="Chip field pattern for multi-value selection (Choices-style)."
          code={`<MultiChoiceField\n  label="Default"\n  options={CHOICES}\n  defaultValue={["1", "2", "3"]}\n/>`}
        >
          <div className="mehbub-select-grid">
            <MultiChoiceField
              label="Default"
              options={CHOICES}
              defaultValue={["1", "2", "3"]}
            />
            <MultiChoiceField
              label="With Remove Button"
              options={CHOICES}
              defaultValue={["1"]}
              removable
            />
          </div>
        </SelectDemoCard>

        <SelectDemoCard
          id="option-groups"
          title="Option Groups"
          description="City list presented as a searchable Combobox."
          code={`<Combobox\n  label="Option groups"\n  placeholder="Choose a city"\n  options={CITIES}\n/>`}
        >
          <Combobox
            label="Option groups"
            placeholder="Choose a city"
            options={CITIES}
          />
        </SelectDemoCard>

        <SelectDemoCard
          id="pass-through"
          title="Passing Through Options"
          description="Compact tags for values added via config."
          code={`<Inline gap="xs">\n  {["one", "two", "three"].map((v) => (\n    <Tag key={v} size="sm" tone="blue" variant="solid">{v}</Tag>\n  ))}\n</Inline>`}
        >
          <Inline gap="xs" wrap>
            {PASS_THROUGH.map((opt) => (
              <Tag key={opt.value} size="sm" tone="blue" variant="solid">
                {opt.label}
              </Tag>
            ))}
          </Inline>
        </SelectDemoCard>

        <SelectDemoCard
          id="no-search"
          title="Options Added Via Config With No Search"
          description="Select without search; Combobox when filtering is needed."
          code={`<Select label="Label Six" options={CHOICES} defaultValue="1" />\n<Combobox label="Searchable" options={CITIES} />`}
        >
          <div className="mehbub-select-grid">
            <Select label="Label Six" options={CHOICES} defaultValue="1" />
            <Combobox
              label="Searchable"
              placeholder="Filter cities…"
              options={CITIES}
              clearable
            />
          </div>
        </SelectDemoCard>

        <SelectDemoCard
          id="sizes"
          title="Select Sizing"
          description="Small, default, and large triggers."
          code={`<Select size="sm" label="Small" options={CHOICES} />\n<Select size="md" label="Default" options={CHOICES} />\n<Select size="lg" label="Large" options={CHOICES} />`}
        >
          <Stack gap="md">
            <Select
              size="sm"
              label="Small"
              options={CHOICES}
              defaultValue="1"
            />
            <Select
              size="md"
              label="Default"
              options={CHOICES}
              defaultValue="2"
            />
            <Select
              size="lg"
              label="Large"
              options={CHOICES}
              defaultValue="3"
            />
          </Stack>
        </SelectDemoCard>

        <SelectDemoCard
          id="states"
          title="Disabled & Error"
          description="Disabled and validation states."
          code={`<Select disabled label="Disabled" options={CHOICES} defaultValue="1" />\n<Select label="Role" error="Select a role to continue." options={CHOICES} />`}
        >
          <div className="mehbub-select-grid">
            <Select
              disabled
              label="Disabled"
              options={CHOICES}
              defaultValue="1"
            />
            <Select
              label="Role"
              error="Select a role to continue."
              options={CHOICES}
            />
          </div>
        </SelectDemoCard>

        <SelectDemoCard
          id="variants"
          title="Variants"
          description="Default, filled, and subtle surfaces."
          code={`<Select variant="default" label="Default" options={CHOICES} />\n<Select variant="filled" label="Filled" options={CHOICES} />\n<Select variant="subtle" label="Subtle" options={CHOICES} />`}
        >
          <div className="mehbub-select-grid">
            <Select
              variant="default"
              label="Default"
              options={CHOICES}
              defaultValue="1"
            />
            <Select
              variant="filled"
              label="Filled"
              options={CHOICES}
              defaultValue="2"
            />
            <Select
              variant="subtle"
              label="Subtle"
              options={CHOICES}
              defaultValue="3"
            />
          </div>
        </SelectDemoCard>
      </Stack>
    </WorkspaceRoute>
  );
}

function SelectDemoCard({
  id,
  title,
  description,
  code,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <Card
      id={id}
      variant="outlined"
      padding="md"
      className="detail-card mehbub-element-card"
    >
      <CardHeader>
        <div className="detail-card-head-row">
          <div>
            <CardTitle className="mehbub-element-title">{title}</CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </div>
          <button
            type="button"
            className="mehbub-show-code"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Hide Code" : "Show Code"}
          </button>
        </div>
      </CardHeader>
      <div className="detail-stage mehbub-select-stage">{children}</div>
      {showCode ? (
        <pre className="detail-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </Card>
  );
}

function MultiChoiceField({
  label,
  options,
  defaultValue = [],
  removable = true,
}: {
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string[];
  removable?: boolean;
}) {
  const [values, setValues] = useState(defaultValue);
  const available = options.filter((opt) => !values.includes(opt.value));

  function remove(value: string) {
    setValues((current) => current.filter((item) => item !== value));
  }

  function add(value: string) {
    if (!value) return;
    setValues((current) =>
      current.includes(value) ? current : [...current, value],
    );
  }

  return (
    <Stack gap="xs" className="mehbub-multi-choice">
      <span className="mehbub-multi-choice-label">{label}</span>
      <div className="mehbub-multi-choice-field">
        <Inline gap="xs" wrap className="mehbub-multi-choice-tags">
          {values.map((value) => {
            const option = options.find((item) => item.value === value);
            if (!option) return null;
            return (
              <Tag
                key={value}
                size="sm"
                tone="blue"
                variant="solid"
                onRemove={removable ? () => remove(value) : undefined}
              >
                {option.label}
              </Tag>
            );
          })}
        </Inline>
        {available.length > 0 ? (
          <div className="mehbub-multi-choice-add">
            <Select
              label={`Add to ${label}`}
              classNames={{ label: "agency-sr-only" }}
              placeholder="Add choice…"
              options={available}
              value=""
              onValueChange={add}
              size="sm"
            />
          </div>
        ) : (
          <Button size="sm" variant="ghost" onClick={() => setValues([])}>
            Clear
          </Button>
        )}
      </div>
    </Stack>
  );
}
