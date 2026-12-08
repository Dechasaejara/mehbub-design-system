import fs from "node:fs";
import path from "node:path";

const egmsRoot = path.resolve("C:/Users/Decha/Desktop/dev/egms-admin");
const outRoot = path.resolve("packages/react/src/data-grid");
// Data-grid CSS is inlined into packages/react/styles.css (single bundle).
// This path is a staging file for porting; merge into styles.css and delete.
const cssOut = path.resolve("packages/react/data-grid.port.css");

const cssStart =
  "/* Data grid — reusable table shell with toolbar, filters, and pagination. */";
const globals = fs.readFileSync(path.join(egmsRoot, "app/globals.css"), "utf8");
const start = globals.indexOf(cssStart);
const end = globals.indexOf("/* —— Lome-style overview", start);
if (start === -1 || end === -1)
  throw new Error("Could not find data-grid CSS block");

const tokenMap = [
  ["var(--background-canvas)", "var(--agency-color-background)"],
  ["var(--foreground-muted)", "var(--agency-color-muted)"],
  ["var(--foreground)", "var(--agency-color-text)"],
  ["var(--border-strong)", "var(--agency-color-border)"],
  ["var(--border)", "var(--agency-color-border)"],
  ["var(--surface-muted)", "var(--agency-color-surface)"],
  [
    "var(--surface-row-alt)",
    "color-mix(in srgb, var(--agency-color-text) 4%, var(--agency-color-surface))",
  ],
  [
    "var(--surface-row)",
    "color-mix(in srgb, var(--agency-color-text) 2%, var(--agency-color-background))",
  ],
  [
    "var(--primary-surface)",
    "color-mix(in srgb, var(--agency-color-primary) 10%, var(--agency-color-background))",
  ],
  [
    "var(--secondary-soft)",
    "color-mix(in srgb, var(--agency-color-primary) 14%, var(--agency-color-surface))",
  ],
  [
    "var(--primary-soft)",
    "color-mix(in srgb, var(--agency-color-primary) 12%, var(--agency-color-surface))",
  ],
  ["var(--primary-dark)", "var(--agency-color-primary)"],
  ["var(--primary)", "var(--agency-color-primary)"],
  ["var(--secondary)", "var(--agency-color-primary)"],
  ["var(--ink-soft)", "var(--agency-color-muted)"],
  ["var(--ink)", "var(--agency-color-text)"],
  ["var(--radius-card)", "var(--agency-radius-md, 8px)"],
  ["var(--radius)", "var(--agency-radius-md, 8px)"],
  ["var(--shadow)", "var(--agency-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%))"],
  ["var(--touch)", "2.75rem"],
  ["var(--space-4)", "var(--agency-space-4, 1rem)"],
];

let css = globals.slice(start, end);
css = css.replaceAll("data-grid-", "agency-data-grid-");
css = css.replaceAll(".agency-data-grid", ".agency-data-grid");
css = css.replaceAll(".data-grid", ".agency-data-grid");
css = css.replaceAll("--data-grid", "--agency-data-grid");
css = css.replaceAll(".sr-only", ".agency-sr-only");
for (const [from, to] of tokenMap) css = css.replaceAll(from, to);
css = `/* Ported from egms-admin — scoped as agency-data-grid */\n${css}`;

fs.mkdirSync(outRoot, { recursive: true });
for (const file of ["types.ts", "utils.ts", "icons.tsx"]) {
  let src = fs.readFileSync(
    path.join(egmsRoot, "components/ui/data-grid", file),
    "utf8",
  );
  src = src.replaceAll("data-grid-icon", "agency-data-grid-icon");
  fs.writeFileSync(path.join(outRoot, file), src);
}

let grid = fs.readFileSync(
  path.join(egmsRoot, "components/ui/data-grid/DataGrid.tsx"),
  "utf8",
);

const header = `"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "@dechasaejara/utils";
import { Button } from "../components/button.js";
import { Card } from "../components/card.js";
import { DataGridSelect } from "./DataGridSelect.js";
import { DEFAULT_LABELS, formatLabel, type DataGridLabels } from "./labels.js";
import { GridIcon } from "./icons.js";
import {
  compareValues,
  downloadFile,
  nodeText,
  openPdfExport,
  toExcelWorkbook,
  normalizeColumns,
  pageNumbers,
  resolveRowHref,
  uniqueCellValues,
  usesSelectFilter,
} from "./utils.js";
import {
  DEFAULT_FEATURES,
  type DataGridColumn,
  type DataGridDensity,
  type DataGridFeatures,
  type DataGridProps,
  type Panel,
  type SortState,
} from "./types.js";

export type {
  DataGridColumn,
  DataGridFeatures,
  DataGridProps,
  DataGridServerPagination,
  DataGridLabels,
} from "./types.js";
export { DEFAULT_LABELS } from "./labels.js";
`;

grid = grid
  .replace(/^"use client";\s*/m, "")
  .replace(/import[\s\S]*?from "\.\/types";\s*/m, "")
  .replace(/export type \{[\s\S]*?\} from "\.\/types";\s*/m, "")
  .replace(/export function DataGrid/, `${header}\n\nexport function DataGrid`);

grid = grid
  .replaceAll("data-grid-", "agency-data-grid-")
  .replaceAll('"data-grid"', '"agency-data-grid"')
  .replaceAll('className="data-grid', 'className="agency-data-grid')
  .replaceAll("`.data-grid", "`.agency-data-grid")
  .replaceAll(" .data-grid", " .agency-data-grid")
  .replaceAll("sr-only", "agency-sr-only")
  .replaceAll(
    "btn btn-ghost",
    "agency-button agency-button--ghost agency-button--sm",
  );

// Remove Next.js routing
grid = grid.replace(
  /import Link from "next\/link";\nimport { usePathname, useRouter, useSearchParams } from "next\/navigation";\nimport { CreateModal, FormModal } from "@\/components\/ui\/CreateModal";\nimport { Dropdown } from "@\/components\/ui\/Dropdown";\nimport { LoadingIndicator } from "@\/components\/ui\/Feedback";\nimport { t } from "@\/lib\/i18n";\n/,
  "",
);

// Patch props destructuring
grid = grid.replace(/locale,\n/, `labels: labelsProp,\n`);
grid = grid.replace(
  /edit,\n  create,\n\}: DataGridProps\)/,
  `onEditRow,\n  createAction,\n  onServerPageChange,\n  linkComponent: LinkComponent = "a",\n}: DataGridProps)`,
);

grid = grid.replace(
  /const router = useRouter\(\);\n  const pathname = usePathname\(\);\n  const searchParams = useSearchParams\(\);\n/,
  `const labels = { ...DEFAULT_LABELS, ...labelsProp };\n`,
);

grid = grid.replace(
  /const showEdit = \(Boolean\(editHref\) \|\| Boolean\(edit\)\) && enabled\.edit;/,
  `const showEdit = (Boolean(editHref) || Boolean(onEditRow)) && enabled.edit;`,
);

grid = grid.replace(
  /const \[editId, setEditId\] = useState<string \| null>\(null\);\n/,
  "",
);

// replace t(locale, ...) calls - simplified with formatLabel
grid = grid.replace(
  /t\(locale, "([^"]+)"(?:, ([^)]+))?\)/g,
  (_, key, params) => {
    if (!params)
      return `labels["${key.replace("grid.", "").replace("common.", "")}"] ?? formatLabel("${key}")`;
    return `formatLabel("${key}", ${params})`;
  },
);

// Fix broken replacements for nested keys - use labels object properly
// Manual fix: rewrite label helper usage in a second pass

grid = grid.replace(
  /function pushPage\(targetPage: number, targetPageSize\?: number\) \{[\s\S]*?\n  \}/m,
  `function pushPage(targetPage: number, targetPageSize?: number) {
    if (!serverMode) {
      setPage(targetPage);
      if (targetPageSize != null) setPageSize(targetPageSize);
      return;
    }
    onServerPageChange?.(
      targetPage,
      targetPageSize ?? serverPagination!.pageSize,
    );
  }`,
);

grid = grid.replace(
  /router\.push\(`\$\{pathname\}\?\$\{params\.toString\(\)\}`\);\n/g,
  "",
);

grid = grid.replace(/\s*router\.refresh\(\);\n/, "\n");

grid = grid.replace(
  /function resetGrid\(\) \{[\s\S]*?onRefresh\?\.\(\);\n/,
  `function resetGrid() {
    setQuery("");
    setColumnFilters({});
    setSort(null);
    setPage(1);
    setPageSize(initialPageSize);
    setDensity("compact");
    setVisible(defaultVisible);
    setPanel(null);
    clearSelection();
    onRefresh?.();
`,
);

grid = grid.replace(/<Dropdown[\s\S]*?\/>/g, (block) => {
  if (block.includes("pageSizeOptions")) {
    return `<DataGridSelect
                  value={String(effectivePageSize)}
                  disabled={loading}
                  options={pageSizeOptions.map((option) => ({
                    value: String(option),
                    label: String(option),
                  }))}
                  onValueChange={(next) => {
                    pushPage(1, Number(next));
                  }}
                  aria-label={labels.rowsPerPage}
                />`;
  }
  return `<DataGridSelect
                          value={columnFilters[column.id] ?? ""}
                          options={[
                            { value: "", label: labels.allValues },
                            ...(meta?.options ?? []).map((option) => ({
                              value: option,
                              label: option,
                            })),
                          ]}
                          onValueChange={(next) => {
                            setColumnFilters((current) => ({
                              ...current,
                              [column.id]: next,
                            }));
                            setPage(1);
                          }}
                        />`;
});

grid = grid.replace(
  /<LoadingIndicator label=\{[\s\S]*?layout="centered" \/>/,
  `<p className="agency-data-grid-loading" role="status">{labels.loading}</p>`,
);

grid = grid.replace(
  /\{create \? \([\s\S]*?\) : null\}/,
  `{createAction ? <div className="agency-data-grid-create">{createAction}</div> : null}`,
);

grid = grid.replace(/<Link\b/g, "<LinkComponent");
grid = grid.replace(/<\/Link>/g, "</LinkComponent>");

grid = grid.replace(
  /\{showEdit && edit \? \([\s\S]*?\) : showEdit && editHref \? \([\s\S]*?\) : null\}/m,
  `{showEdit && onEditRow ? (
                              <button
                                type="button"
                                className="agency-data-grid-action"
                                data-action="edit"
                                aria-label={labels.edit}
                                title={labels.edit}
                                onClick={() => onEditRow(record.id)}
                              >
                                <GridIcon name="edit" />
                              </button>
                            ) : showEdit && editHref ? (
                              <LinkComponent
                                href={resolveRowHref(editHref, record.id)}
                                className="agency-data-grid-action"
                                data-action="edit"
                                aria-label={labels.edit}
                                title={labels.edit}
                              >
                                <GridIcon name="edit" />
                              </LinkComponent>
                            ) : null}`,
);

grid = grid.replace(/\{edit && editId \? \([\s\S]*?\) : null\}\n/g, "");

fs.writeFileSync(path.join(outRoot, "DataGrid.tsx"), grid);

// types patch
let types = fs.readFileSync(path.join(outRoot, "types.ts"), "utf8");
types = types.replace(
  /locale: import\("@\/lib\/i18n"\)\.Locale;/,
  `labels?: import("./labels.js").DataGridLabels;`,
);
types = types.replace(/export type DataGridCreate[\s\S]*?};\n\n/, "");
types = types.replace(/export type DataGridEdit[\s\S]*?};\n\n/, "");
types = types.replace(
  /  edit\?: DataGridEdit;\n/,
  `  onEditRow?: (id: string) => void;\n`,
);
types = types.replace(
  /  create\?: DataGridCreate;/,
  `  createAction?: import("react").ReactNode;\n  onServerPageChange?: (page: number, pageSize: number) => void;\n  linkComponent?: "a" | React.ComponentType<{ href: string; className?: string; children?: React.ReactNode; "aria-label"?: string; title?: string }>;\n`,
);
types = types.replace(
  /import type { ReactNode } from "react";/,
  `import type { ComponentType, ReactNode } from "react";`,
);
types = types.replace(
  /linkComponent\?: "a" \| React\.ComponentType/,
  `linkComponent?: "a" | ComponentType`,
);
fs.writeFileSync(path.join(outRoot, "types.ts"), types);

fs.writeFileSync(cssOut, css);
console.log("Ported data-grid to", outRoot);
