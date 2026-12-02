"use client";

import { getComponentExamples } from "../../lib/component-examples";
import { DocsExample, DocsSection } from "./DocsExample";
import { DocsPage } from "./DocsPage";

export function ComponentDocsView({
  name,
  description,
  maturity,
  packageName,
  packageVersion,
  since,
}: {
  name: string;
  description: string;
  maturity?: string;
  packageName?: string;
  packageVersion?: string;
  since?: string;
}) {
  const sections = getComponentExamples(name);
  const toc = sections.map((section) => ({
    id: section.id,
    label: section.title,
  }));

  return (
    <DocsPage
      title={name}
      description={description}
      maturity={maturity}
      packageName={packageName}
      packageVersion={packageVersion}
      since={since}
      importSnippet={`import { ${name} } from "${packageName ?? "@dechasaejara/react"}";`}
      toc={toc}
    >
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
    </DocsPage>
  );
}
