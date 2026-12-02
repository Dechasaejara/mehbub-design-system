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
  examples: ComponentExample[];
};
