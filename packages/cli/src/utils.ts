import { access } from "node:fs/promises";

export const exists = async (path: string) =>
  access(path).then(
    () => true,
    () => false,
  );

export const title = (slug: string) =>
  slug
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function updateCssImport(css: string, importLine: string) {
  if (css.includes(importLine.trim())) return css;
  const imports = [...css.matchAll(/^\s*@import\s+[^;]+;\s*/gm)];
  const insertion = imports.length
    ? imports.at(-1)!.index! + imports.at(-1)![0].length
    : 0;
  return `${css.slice(0, insertion)}${importLine}${css.slice(insertion)}`;
}
