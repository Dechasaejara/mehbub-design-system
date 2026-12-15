import type { ReactNode } from "react";

export type ComponentExample = {
  id: string;
  title?: string;
  description?: string;
  code: string;
  render: ReactNode;
};

export type ComponentExampleSection = {
  id: string;
  title: string;
  description?: string;
  /** Column span in the 3-column BentoGrid (defaults to 3 when 3+ examples, else 1). */
  colSpan?: 1 | 2 | 3;
  examples: ComponentExample[];
};
