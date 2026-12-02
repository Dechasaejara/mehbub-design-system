"use client";

import { getComponentExamples } from "../../lib/component-examples";
import { DocsExample, DocsSection } from "./DocsExample";

export function ComponentDocsBody({ name }: { name: string }) {
  const sections = getComponentExamples(name);

  return (
    <>
      {sections.map((section) => (
        <DocsSection
          key={section.id}
          id={section.id}
          title={section.title}
          description={section.description}
        >
          {section.examples.map((example) => (
            <DocsExample
              key={example.id}
              id={example.id}
              title={example.title}
              description={example.description}
              code={example.code}
            >
              {example.render}
            </DocsExample>
          ))}
        </DocsSection>
      ))}
    </>
  );
}
