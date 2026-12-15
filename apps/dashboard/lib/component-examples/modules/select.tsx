"use client";

import type { ComponentExampleSection } from "../types";

import { Combobox, Select } from "@dechasaejara/react";

const TEAM_OPTIONS = [
  { value: "eng", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations" },
];

const COUNTRY_OPTIONS = [
  { value: "et", label: "Ethiopia", description: "Addis Ababa" },
  { value: "ke", label: "Kenya", description: "Nairobi" },
  { value: "ug", label: "Uganda", description: "Kampala" },
];

export const selectSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "A single choice from a short list. Keep the label visible and the placeholder specific.",
    examples: [
      {
        id: "select-default",
        title: "Single choice",
        code: `import { Select } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <Select\n      label="Team"\n      placeholder="Choose a team"\n      options={[\n        { value: "eng", label: "Engineering" },\n        { value: "design", label: "Design" },\n        { value: "ops", label: "Operations" },\n      ]}\n    />\n  );\n}`,
        render: (
          <div className="detail-demo-field">
            <Select
              label="Team"
              placeholder="Choose a team"
              options={TEAM_OPTIONS}
            />
          </div>
        ),
      },
      {
        id: "select-filled",
        title: "Filled",
        code: `import { Select } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <Select variant="filled" label="Team" options={[{ value: "eng", label: "Engineering" }]} />\n  );\n}`,
        render: (
          <div className="detail-demo-field">
            <Select
              variant="filled"
              label="Team"
              defaultValue="design"
              options={TEAM_OPTIONS}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: "searchable",
    title: "Searchable",
    description:
      "Combobox filters long lists as the user types. Use it when options run past about seven items.",
    examples: [
      {
        id: "combobox-default",
        title: "Combobox",
        code: `import { Combobox } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <Combobox\n      label="Country"\n      clearable\n      options={[\n        { value: "et", label: "Ethiopia", description: "Addis Ababa" },\n        { value: "ke", label: "Kenya", description: "Nairobi" },\n        { value: "ug", label: "Uganda", description: "Kampala" },\n      ]}\n    />\n  );\n}`,
        render: (
          <div className="detail-demo-field">
            <Combobox label="Country" clearable options={COUNTRY_OPTIONS} />
          </div>
        ),
      },
      {
        id: "select-error",
        title: "Error",
        code: `import { Select } from "@dechasaejara/react";\n\nexport default function Example() {\n  return (\n    <Select\n      label="Role"\n      error="Select a role to continue."\n      options={[{ value: "admin", label: "Admin" }]}\n    />\n  );\n}`,
        render: (
          <div className="detail-demo-field">
            <Select
              label="Role"
              error="Select a role to continue."
              options={[{ value: "admin", label: "Admin" }]}
            />
          </div>
        ),
      },
    ],
  },
];
