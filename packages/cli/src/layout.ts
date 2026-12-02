export function isSafeLayoutForPatch(source: string): boolean {
  if (!/export\s+default\s+function/m.test(source)) return false;
  if (!/<html\b/i.test(source) || !/<body\b/i.test(source)) return false;
  const body = /<body\b[^>]*>([\s\S]*?)<\/body>/m.exec(source);
  if (!body) return false;
  return body[1].includes("{children}");
}

export function assertDefaultExport(source: string): boolean {
  return /export\s+default\s+function/m.test(source);
}

export function updateNextLayout(source: string) {
  if (source.includes("<AppProviders>") || source.includes("<AppProviders ")) {
    return {
      source,
      changed: false,
      reason: "AppProviders is already connected",
    };
  }
  if (!isSafeLayoutForPatch(source)) {
    return {
      source,
      changed: false,
      reason:
        "Layout is not a standard root layout; use layout.mehbub.example.tsx",
    };
  }
  let next = source;
  const body = /(<body\b[^>]*>)([\s\S]*?)(<\/body>)/m.exec(next)!;
  const wrapped = body[2].replace(
    "{children}",
    "<AppProviders>{children}</AppProviders>",
  );
  next = `${next.slice(0, body.index)}${body[1]}${wrapped}${body[3]}${next.slice(body.index + body[0].length)}`;
  if (
    !next.includes('from "./providers"') &&
    !next.includes("from './providers'")
  ) {
    const importLines = [...next.matchAll(/^import .*?;\s*$/gm)];
    const insertion = importLines.length
      ? importLines.at(-1)!.index! + importLines.at(-1)![0].length
      : 0;
    next = `${next.slice(0, insertion)}import { AppProviders } from "./providers";\n${next.slice(insertion)}`;
  }
  if (!assertDefaultExport(next)) {
    return {
      source,
      changed: false,
      reason: "Patch would remove the default export; layout left unchanged",
    };
  }
  return {
    source: next,
    changed: true,
    reason: "Connected AppProviders around the root children",
  };
}

export function exampleNextRootLayout(): string {
  return `import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "./providers";

export const metadata: Metadata = {
  title: "App",
  description: "Mehbub design system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
`;
}
