import {
  resolveTheme,
  themeToCssVariables,
  type AgencyTheme,
  type DesignStyle,
  type ThemeMode,
} from "@dechasaejara/themes";
import designTokens from "../data/design-tokens.json";

type ZipEntry = {
  path: string;
  content: string;
};

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZip(entries: ZipEntry[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path);
    const dataBytes = encoder.encode(entry.content);
    const checksum = crc32(dataBytes);

    const localHeader = new ArrayBuffer(30 + nameBytes.length);
    const lv = new DataView(localHeader);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0, true);
    lv.setUint16(8, 0, true); // store (uncompressed)
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    new Uint8Array(localHeader, 30).set(nameBytes);

    const centralHeader = new ArrayBuffer(46 + nameBytes.length);
    const cv = new DataView(centralHeader);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    new Uint8Array(centralHeader, 46).set(nameBytes);

    const lhBytes = new Uint8Array(localHeader);
    localParts.push(lhBytes, dataBytes);
    centralParts.push(new Uint8Array(centralHeader));
    offset += lhBytes.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const endRecord = new ArrayBuffer(22);
  const ev = new DataView(endRecord);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const allParts: BlobPart[] = [
    ...localParts.map((part) => new Uint8Array(part)),
    ...centralParts.map((part) => new Uint8Array(part)),
    new Uint8Array(endRecord),
  ];
  return new Blob(allParts, { type: "application/zip" });
}

function formatCssBlock(
  selector: string,
  vars: Record<string, string>,
): string {
  const lines = Object.entries(vars)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `  ${key}: ${value};`);
  return `${selector} {\n${lines.join("\n")}\n}\n`;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function downloadDesignTokensZip({
  brandName,
  theme,
  mode,
  designStyle,
}: {
  brandName: string;
  theme: AgencyTheme;
  mode: ThemeMode;
  designStyle: DesignStyle;
}) {
  const slug = slugify(brandName) || "brand";
  const folder = `${slug}-design-tokens`;
  const lightVars = themeToCssVariables(theme, "light");
  const darkVars = themeToCssVariables(theme, "dark");

  const tokensCss = [
    `/* Mehbub Design System — ${brandName} (${designStyle}) */`,
    `/* Generated ${new Date().toISOString()} */`,
    "",
    formatCssBlock(":root", lightVars),
    formatCssBlock('[data-color-mode="dark"]', darkVars),
  ].join("\n");

  const themeCss = [
    `/* Active brand theme variables (${mode} mode) */`,
    formatCssBlock(`[data-brand="${slug}"]`, themeToCssVariables(theme, mode)),
  ].join("\n");

  const styleCss = [
    `/* Active design style preset: ${designStyle} */`,
    `/* Apply data-design-style="${designStyle}" on your root container or pass designStyle="${designStyle}" to <AgencyProvider>. */`,
    designStyle === "modern"
      ? `/* "modern" is the built-in default in @dechasaejara/react/styles.css */`
      : `@import "@dechasaejara/react/styles/presets/${designStyle}.css";`,
    "",
  ].join("\n");

  const tokensJson = JSON.stringify(
    {
      schemaVersion: "1.0.0",
      exportedAt: new Date().toISOString(),
      brand: brandName,
      designStyle,
      mode,
      resolvedTheme: resolveTheme(theme, mode),
      sourceTheme: theme,
      designTokens,
    },
    null,
    2,
  );

  const readmeTxt = [
    `Mehbub Design System — ${brandName}`,
    `Design style: ${designStyle}`,
    `Active mode: ${mode}`,
    "",
    "Included files:",
    "  - tokens.css        Light & dark CSS custom properties (:root + [data-color-mode=\"dark\"])",
    "  - theme.css         Scoped brand variables ([data-brand=\"...\"])",
    "  - design-style.css  Active design style preset import",
    "  - tokens.json       Full design tokens & resolved theme JSON",
    "",
  ].join("\n");

  const blob = buildZip([
    { path: `${folder}/tokens.css`, content: tokensCss },
    { path: `${folder}/theme.css`, content: themeCss },
    { path: `${folder}/design-style.css`, content: styleCss },
    { path: `${folder}/tokens.json`, content: tokensJson },
    { path: `${folder}/README.txt`, content: readmeTxt },
  ]);

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${folder}.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
