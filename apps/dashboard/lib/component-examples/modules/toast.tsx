"use client";

import type { ComponentExampleSection } from "../types";

import { Button, ToastProvider, useToast } from "@dechasaejara/react";

function ToastTrigger({
  label,
  tone,
}: {
  label: string;
  tone: "neutral" | "success" | "danger";
}) {
  const { toast } = useToast();
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          title: tone === "success" ? "Saved" : "Action needed",
          description:
            tone === "success"
              ? "Changes synced to the workspace."
              : "Check the highlighted fields.",
          tone,
        })
      }
    >
      {label}
    </Button>
  );
}

function ToastDemo({
  label,
  tone,
}: {
  label: string;
  tone: "neutral" | "success" | "danger";
}) {
  return (
    <ToastProvider>
      <ToastTrigger label={label} tone={tone} />
    </ToastProvider>
  );
}

export const toastSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Brief, non-blocking feedback after an action. Toasts pause on hover and focus, and dismiss on their own.",
    examples: [
      {
        id: "toast-success",
        title: "Success",
        code: `import { Button, ToastProvider, useToast } from "@dechasaejara/react";\n\nfunction NotifyButton() {\n  const { toast } = useToast();\n  return (\n    <Button\n      variant="secondary"\n      onClick={() =>\n        toast({ title: "Saved", description: "Changes synced to the workspace.", tone: "success" })\n      }\n    >\n      Save changes\n    </Button>\n  );\n}\n\nexport default function Example() {\n  return (\n    <ToastProvider>\n      <NotifyButton />\n    </ToastProvider>\n  );\n}`,
        render: <ToastDemo label="Save changes" tone="success" />,
      },
      {
        id: "toast-danger",
        title: "Danger",
        code: `import { Button, ToastProvider, useToast } from "@dechasaejara/react";\n\nfunction AlertButton() {\n  const { toast } = useToast();\n  return (\n    <Button\n      variant="secondary"\n      onClick={() =>\n        toast({ title: "Action needed", description: "Check the highlighted fields.", tone: "danger" })\n      }\n    >\n      Submit form\n    </Button>\n  );\n}\n\nexport default function Example() {\n  return (\n    <ToastProvider>\n      <AlertButton />\n    </ToastProvider>\n  );\n}`,
        render: <ToastDemo label="Submit form" tone="danger" />,
      },
    ],
  },
];
