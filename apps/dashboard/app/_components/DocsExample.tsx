"use client";

import { useState, type ReactNode } from "react";

export function DocsExample({
  id,
  title,
  description,
  code,
  children,
}: {
  id?: string;
  title?: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article className="docs-example" id={id}>
      {title ? <h3 className="docs-example-title">{title}</h3> : null}
      {description ? <p className="docs-example-copy">{description}</p> : null}
      <div className="docs-example-stage">{children}</div>
      <div className="docs-example-toolbar">
        <button
          type="button"
          className="docs-code-toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide code" : "Show code"}
        </button>
      </div>
      {open ? (
        <pre className="docs-example-code">
          <code>{code}</code>
        </pre>
      ) : null}
    </article>
  );
}

export function DocsSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="docs-section" id={id}>
      <header className="docs-section-heading">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </header>
      <div className="docs-section-body">{children}</div>
    </section>
  );
}
