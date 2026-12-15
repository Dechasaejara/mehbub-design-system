"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Accordion } from "@dechasaejara/react";

const ITEMS = [
  {
    id: "billing",
    title: "Billing address",
    meta: "Required",
    children: "Invoices are sent to this address.",
  },
  {
    id: "tax",
    title: "Tax information",
    children: "Add a VAT or tax number if your company needs one.",
  },
];

export const accordionSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Reveal secondary detail without leaving the page. Only the content that matters should start open.",
    examples: [
      {
        id: "accordion-card",
        title: "Card",
        code: importCode(
          "Accordion",
          `export default function Example() {\n  return (\n    <Accordion\n      defaultValue="billing"\n      items={[\n        { id: "billing", title: "Billing address", meta: "Required", children: "Invoices are sent to this address." },\n        { id: "tax", title: "Tax information", children: "Add a VAT or tax number." },\n      ]}\n    />\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Accordion defaultValue="billing" items={ITEMS} />
          </div>
        ),
      },
      {
        id: "accordion-bordered",
        title: "Bordered",
        code: importCode(
          "Accordion",
          `export default function Example() {\n  return <Accordion variant="bordered" items={items} />;\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Accordion variant="bordered" items={ITEMS} />
          </div>
        ),
      },
      {
        id: "accordion-flush",
        title: "Flush",
        code: importCode(
          "Accordion",
          `export default function Example() {\n  return <Accordion variant="flush" items={items} />;\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Accordion variant="flush" items={ITEMS} />
          </div>
        ),
      },
    ],
  },
];
