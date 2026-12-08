import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  exampleNextRootLayout,
  isSafeLayoutForPatch,
  updateNextLayout,
} from "./layout.js";
import { exists, title, updateCssImport } from "./utils.js";

export type WiringResult = {
  messages: string[];
};

/**
 * Ensure single styles.css import + AppProviders when missing.
 * Never overwrites user pages or unsafe layouts.
 */
export async function ensureAppWiring(opts: {
  root: string;
  scope: string;
  brand: string;
  framework: string;
  native: boolean;
  dryRun: boolean;
}): Promise<WiringResult> {
  const { root, scope, brand, framework, native, dryRun } = opts;
  const messages: string[] = [];
  const brandName = brand.replace(/^client-/, "");
  const themeName = `Client${title(brandName)}${native ? "Native" : ""}Theme`;
  const uiPackage = native ? `${scope}/react-native` : `${scope}/react`;
  const provider = native
    ? `import React from "react";\nimport { AgencyNativeProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}/native";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyNativeProvider theme={${themeName}}>{children}</AgencyNativeProvider>;\n}\n`
    : `${framework === "next" ? '"use client";\n\n' : ""}import React from "react";\nimport { AgencyProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyProvider theme={${themeName}}>{children}</AgencyProvider>;\n}\n`;

  const appDir = (await exists(join(root, "src/app"))) ? "src/app" : "app";
  const providerPath =
    framework === "next"
      ? join(appDir, "providers.tsx")
      : join("src", "theme", "AgencyProvider.tsx");

  if (!(await exists(join(root, providerPath)))) {
    if (!dryRun) {
      await mkdir(dirname(join(root, providerPath)), { recursive: true });
      await writeFile(join(root, providerPath), provider);
    }
    messages.push(`${dryRun ? "Would create" : "Created"} ${providerPath}`);
  } else {
    messages.push(`Preserved ${providerPath}`);
  }

  if (native) return { messages };

  const cssPath =
    framework === "next"
      ? join(appDir, "globals.css")
      : (await exists(join(root, "src/index.css")))
        ? "src/index.css"
        : "src/mehbub.css";
  const cssImport = `@import "${scope}/react/styles.css";\n`;
  if (await exists(join(root, cssPath))) {
    const current = await readFile(join(root, cssPath), "utf8");
    // Strip legacy per-feature CSS imports if present
    let cleaned = current.replace(
      new RegExp(
        `^\\s*@import\\s+["']${scope}/react/(?:data-grid|admin-ui|shell)\\.css["']\\s*;\\s*\\n?`,
        "gm",
      ),
      "",
    );
    const updated = updateCssImport(cleaned, cssImport);
    if (updated !== current) {
      if (!dryRun) await writeFile(join(root, cssPath), updated);
      messages.push(`${dryRun ? "Would update" : "Updated"} ${cssPath}`);
    }
  } else if (!dryRun) {
    await mkdir(dirname(join(root, cssPath)), { recursive: true });
    await writeFile(join(root, cssPath), cssImport);
    messages.push(`Created ${cssPath}`);
  } else {
    messages.push(`Would create ${cssPath}`);
  }

  if (framework === "next") {
    const layoutPath = join(appDir, "layout.tsx");
    if (await exists(join(root, layoutPath))) {
      const current = await readFile(join(root, layoutPath), "utf8");
      if (!isSafeLayoutForPatch(current)) {
        const examplePath = join(appDir, "layout.mehbub.example.tsx");
        if (!(await exists(join(root, examplePath)))) {
          if (!dryRun) {
            await writeFile(join(root, examplePath), exampleNextRootLayout());
          }
          messages.push(
            `${dryRun ? "Would create" : "Created"} ${examplePath} (layout left unchanged)`,
          );
        } else {
          messages.push(
            `Non-standard ${layoutPath}; left unchanged (see layout.mehbub.example.tsx)`,
          );
        }
      } else {
        const updated = updateNextLayout(current);
        if (updated.changed) {
          if (!dryRun) await writeFile(join(root, layoutPath), updated.source);
          messages.push(`${dryRun ? "Would update" : "Updated"} ${layoutPath}`);
        } else {
          messages.push(updated.reason);
        }
      }
    } else {
      messages.push(
        `No ${layoutPath} found; wrap root children with AppProviders manually.`,
      );
    }
  }

  return { messages };
}
