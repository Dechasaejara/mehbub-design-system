import { describe, expect, it } from "vitest";
import {
  isSafeLayoutForPatch,
  updateNextLayout,
} from "./layout.js";

const standardLayout = `import type { ReactNode } from "react";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`;

const brokenLayout = `export function AppWrapper({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
`;

describe("layout", () => {
  it("accepts create-next-app style root layout", () => {
    expect(isSafeLayoutForPatch(standardLayout)).toBe(true);
  });

  it("rejects layout without default export and html/body", () => {
    expect(isSafeLayoutForPatch(brokenLayout)).toBe(false);
  });

  it("wraps children with AppProviders", () => {
    const result = updateNextLayout(standardLayout);
    expect(result.changed).toBe(true);
    expect(result.source).toContain("<AppProviders>{children}</AppProviders>");
    expect(result.source).toMatch(/export\s+default\s+function/);
  });

  it("does not patch unsafe layouts", () => {
    const result = updateNextLayout(brokenLayout);
    expect(result.changed).toBe(false);
  });
});