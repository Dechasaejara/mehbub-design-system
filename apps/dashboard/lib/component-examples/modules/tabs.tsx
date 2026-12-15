"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@dechasaejara/react";

export const tabsSections: ComponentExampleSection[] = [
  {
    id: "default",
    title: "Default",
    description:
      "Switch between related views in the same context. Arrow keys move focus between tabs.",
    examples: [
      {
        id: "tabs-underline",
        title: "Underline",
        code: importCode(
          "Tabs",
          `export default function Example() {\n  return (\n    <Tabs defaultValue="overview">\n      <TabsList>\n        <TabsTrigger value="overview">Overview</TabsTrigger>\n        <TabsTrigger value="billing">Billing</TabsTrigger>\n      </TabsList>\n      <TabsContent value="overview">Project summary</TabsContent>\n      <TabsContent value="billing">Invoices and plans</TabsContent>\n    </Tabs>\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">Project summary.</TabsContent>
              <TabsContent value="billing">Invoices and plans.</TabsContent>
              <TabsContent value="team">Members and roles.</TabsContent>
            </Tabs>
          </div>
        ),
      },
    ],
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Pills suit segmented toggles. Enclosed suits dense admin panels. Vertical suits settings sidebars.",
    examples: [
      {
        id: "tabs-pills",
        title: "Pills",
        code: importCode(
          "Tabs",
          `export default function Example() {\n  return (\n    <Tabs defaultValue="week" variant="pills">\n      <TabsList>\n        <TabsTrigger value="day">Day</TabsTrigger>\n        <TabsTrigger value="week">Week</TabsTrigger>\n        <TabsTrigger value="month">Month</TabsTrigger>\n      </TabsList>\n    </Tabs>\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Tabs defaultValue="week" variant="pills">
              <TabsList>
                <TabsTrigger value="day">Day</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="month">Month</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        ),
      },
      {
        id: "tabs-enclosed",
        title: "Enclosed",
        code: importCode(
          "Tabs",
          `export default function Example() {\n  return (\n    <Tabs defaultValue="all" variant="enclosed">\n      <TabsList>\n        <TabsTrigger value="all">All</TabsTrigger>\n        <TabsTrigger value="open">Open</TabsTrigger>\n      </TabsList>\n    </Tabs>\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Tabs defaultValue="all" variant="enclosed">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="open">Open</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        ),
      },
      {
        id: "tabs-vertical",
        title: "Vertical",
        code: importCode(
          "Tabs",
          `export default function Example() {\n  return (\n    <Tabs defaultValue="profile" orientation="vertical">\n      <TabsList>\n        <TabsTrigger value="profile">Profile</TabsTrigger>\n        <TabsTrigger value="security">Security</TabsTrigger>\n      </TabsList>\n      <TabsContent value="profile">Name and avatar.</TabsContent>\n    </Tabs>\n  );\n}`,
        ),
        render: (
          <div className="detail-demo-block">
            <Tabs defaultValue="profile" orientation="vertical">
              <TabsList>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>
              <TabsContent value="profile">Name and avatar.</TabsContent>
            </Tabs>
          </div>
        ),
      },
    ],
  },
];
