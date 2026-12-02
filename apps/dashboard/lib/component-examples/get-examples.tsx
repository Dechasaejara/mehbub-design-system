"use client";

import { ComponentPreview } from "../../app/_components/ComponentPreview";
import type { ComponentExampleSection } from "./types";
import { componentExampleRegistry } from "./registry";

export function getComponentExamples(name: string): ComponentExampleSection[] {
  if (componentExampleRegistry[name]) return componentExampleRegistry[name];

  return [
    {
      id: "default",
      title: "Default",
      description: `Live preview of ${name} from @dechasaejara/react.`,
      examples: [
        {
          id: `${name.toLowerCase()}-default`,
          code: `import { ${name} } from "@dechasaejara/react";\n\nexport default function Example() {\n  return <${name} />;\n}`,
          render: <ComponentPreview name={name} />,
        },
      ],
    },
  ];
}
