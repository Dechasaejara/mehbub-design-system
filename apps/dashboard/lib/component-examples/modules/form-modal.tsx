"use client";

import { useState } from "react";
import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Button, FormModal, Input } from "@dechasaejara/react";

function FormModalDemo({
  triggerLabel,
  title,
  submitLabel,
  error,
  size,
  description = "Changes apply to every member of this project.",
}: {
  triggerLabel: string;
  title: string;
  submitLabel: string;
  error?: string;
  size?: "sm" | "md" | "lg" | "wide" | "default";
  description?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {triggerLabel}
      </Button>
      <FormModal
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        size={size}
        submitLabel={submitLabel}
        error={error}
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
      >
        <Input label="Project name" defaultValue="Alpha" />
      </FormModal>
    </>
  );
}

export const formModalSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "A dialog that wraps a form, with a built-in submit and cancel row. Use it for edits that should not happen inline.",
    examples: [
      {
        id: "formmodal-edit",
        title: "Edit",
        code: importCode(
          "FormModal",
          `import { useState } from "react";\nimport { Button, FormModal, Input } from "@dechasaejara/react";\n\nexport default function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <Button variant="secondary" onClick={() => setOpen(true)}>Edit project</Button>\n      <FormModal\n        open={open}\n        onOpenChange={setOpen}\n        title="Edit project"\n        submitLabel="Save changes"\n        onSubmit={(event) => {\n          event.preventDefault();\n          setOpen(false);\n        }}\n      >\n        <Input label="Project name" defaultValue="Alpha" />\n      </FormModal>\n    </>\n  );\n}`,
        ),
        render: (
          <FormModalDemo
            triggerLabel="Edit project"
            title="Edit project"
            submitLabel="Save changes"
          />
        ),
      },
      {
        id: "formmodal-create",
        title: "Create",
        description:
          "Use FormModal for create flows. Prefer size=\"wide\" (680px) when the form has more than a few fields.",
        code: importCode(
          "FormModal",
          `import { useState } from "react";\nimport { Button, FormModal, Input } from "@dechasaejara/react";\n\nexport default function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <Button onClick={() => setOpen(true)}>New organization</Button>\n      <FormModal\n        open={open}\n        onOpenChange={setOpen}\n        title="New organization"\n        description="Create a registration record."\n        size="wide"\n        submitLabel="Create"\n        onSubmit={(event) => {\n          event.preventDefault();\n          setOpen(false);\n        }}\n      >\n        <Input label="Legal name" />\n      </FormModal>\n    </>\n  );\n}`,
        ),
        render: (
          <FormModalDemo
            triggerLabel="New organization"
            title="New organization"
            submitLabel="Create"
            size="wide"
            description="Create a registration record."
          />
        ),
      },
      {
        id: "formmodal-error",
        title: "Error state",
        code: importCode(
          "FormModal",
          `import { useState } from "react";\nimport { Button, FormModal, Input } from "@dechasaejara/react";\n\nexport default function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <Button variant="secondary" onClick={() => setOpen(true)}>Open new project</Button>\n      <FormModal\n        open={open}\n        onOpenChange={setOpen}\n        title="New project"\n        submitLabel="Create"\n        error="Name already exists"\n        onSubmit={(event) => event.preventDefault()}\n      >\n        <Input label="Project name" defaultValue="Alpha" />\n      </FormModal>\n    </>\n  );\n}`,
        ),
        render: (
          <FormModalDemo
            triggerLabel="Open new project"
            title="New project"
            submitLabel="Create"
            error="Name already exists"
          />
        ),
      },
    ],
  },
];
