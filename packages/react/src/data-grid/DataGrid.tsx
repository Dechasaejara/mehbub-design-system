"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { cx } from "@dechasaejara/utils";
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
} from "./types.js";
export type { DataGridLabels } from "./labels.js";
export { DEFAULT_LABELS } from "./labels.js";

function useClickOutside(
  refs: Array<RefObject<HTMLElement | null>>,
  active: boolean,
  onClose: () => void,
) {
  useEffect(() => {
    if (!active) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (refs.some((ref) => ref.current?.contains(target))) return;
      onClose();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [active, onClose, refs]);
}

function GridToast({ message }: { message: string }) {
  return (
    <div className="agency-data-grid-toast" role="status" aria-live="polite">
      <GridIcon name="check" className="h-4 w-4 text-ok" />
      <span>{message}</span>
    </div>
  );
}

function GridCheckbox({
  checked,
  indeterminate,
  onChange,
  label,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate);
  }, [indeterminate]);
  return (
    <label className="agency-data-grid-checkbox">
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        aria-label={label}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="agency-data-grid-checkbox-box" aria-hidden />
    </label>
  );
}

function ToolbarButton({
  active,
  pressed,
  label,
  icon,
  onClick,
  variant = "ghost",
  className = "",
  badge,
}: {
  active?: boolean;
  pressed?: boolean;
  label: string;
  icon: ReactNode;
  onClick: () => void;
  variant?: "ghost" | "primary";
  className?: string;
  badge?: number;
}) {
  return (
    <button
      type="button"
      className={[
        "agency-data-grid-toolbar-btn",
        variant === "primary" ? "agency-data-grid-toolbar-btn-primary" : "",
        active ? "is-active" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      aria-expanded={pressed}
      onClick={onClick}
    >
      {icon}
      <span className="agency-data-grid-toolbar-label">{label}</span>
      {badge ? <span className="agency-data-grid-badge">{badge}</span> : null}
    </button>
  );
}

function DropdownPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={["agency-data-grid-dropdown", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

function rowNumberAt(
  index: number,
  paginated: boolean,
  page: number,
  pageSize: number,
) {
  return paginated ? (page - 1) * pageSize + index + 1 : index + 1;
}

function FillerRows({
  columns,
  selection,
  rowNumbers,
  actions,
  density,
  count,
}: {
  columns: number;
  selection: boolean;
  rowNumbers: boolean;
  actions: boolean;
  density: DataGridDensity;
  count: number;
}) {
  if (count <= 0) return null;
  return (
    <>
      {Array.from({ length: count }, (_, row) => (
        <tr
          key={`filler-${row}`}
          className="agency-data-grid-row agency-data-grid-row-filler"
          aria-hidden
        >
          {selection ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-check" />
          ) : null}
          {rowNumbers ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-num" />
          ) : null}
          {Array.from({ length: columns }, (__, col) => (
            <td
              key={col}
              className={[
                "agency-data-grid-cell",
                density === "compact" ? "is-compact" : "",
              ].join(" ")}
            />
          ))}
          {actions ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-action" />
          ) : null}
        </tr>
      ))}
    </>
  );
}

function SkeletonRows({
  columns,
  selection,
  rowNumbers,
  actions,
  density,
  count,
}: {
  columns: number;
  selection: boolean;
  rowNumbers: boolean;
  actions: boolean;
  density: DataGridDensity;
  count: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, row) => (
        <tr
          key={row}
          className="agency-data-grid-row agency-data-grid-row-skeleton"
        >
          {selection ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-check">
              <div className="skeleton h-4 w-4 rounded" />
            </td>
          ) : null}
          {rowNumbers ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-num">
              <div className="skeleton mx-auto h-4 w-4 rounded" />
            </td>
          ) : null}
          {Array.from({ length: columns }, (__, col) => (
            <td
              key={col}
              className={[
                "agency-data-grid-cell",
                density === "compact" ? "is-compact" : "",
              ].join(" ")}
            >
              <div
                className="skeleton h-4 rounded"
                style={{ width: `${55 + ((row + col) % 4) * 12}%` }}
              />
            </td>
          ))}
          {actions ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-action">
              <div className="skeleton mx-auto h-4 w-4 rounded" />
            </td>
          ) : null}
        </tr>
      ))}
    </>
  );
}

export function DataGrid({
  columns,
  rows,
  empty,
  labels: labelsProp,
  features,
  rowIds,
  selectedRowIds,
  onSelectionChange,
  searchValues,
  sortValues,
  initialPageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
  serverPagination,
  exportFilename = "egms-data",
  toolbar,
  bulkActions,
  onRefresh,
  loading = false,
  resetFiltersNonce,
  noResults,
  caption,
  onRowClick,
  rowHref,
  viewHref,
  editHref,
  onEditRow,
  createAction,
  onServerPageChange,
  linkComponent: LinkComponent = "a",
}: DataGridProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const serverMode = Boolean(serverPagination);
  const gridId = useId();
  const enabled = { ...DEFAULT_FEATURES, ...features };
  const resolvedViewHref = viewHref ?? rowHref;
  const showView = Boolean(resolvedViewHref) && enabled.view;
  const showEdit = (Boolean(editHref) || Boolean(onEditRow)) && enabled.edit;
  const hasActions = showView || showEdit;
  const normalizedColumns = useMemo(() => normalizeColumns(columns), [columns]);
  const defaultVisible = useMemo(
    () =>
      Object.fromEntries(
        normalizedColumns.map((column) => [
          column.id,
          column.visible !== false,
        ]),
      ),
    [normalizedColumns],
  );

  const columnsMenuRef = useRef<HTMLDivElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>(
    {},
  );
  const [sort, setSort] = useState<SortState>(null);
  const [page, setPage] = useState(1);
  const [pageJump, setPageJump] = useState("");
  const [pageSize, setPageSize] = useState(
    serverPagination?.pageSize ?? initialPageSize,
  );
  const [internalSelected, setInternalSelected] = useState<Set<string>>(
    new Set(),
  );
  const [density, setDensity] = useState<DataGridDensity>("comfortable");
  const [visible, setVisible] =
    useState<Record<string, boolean>>(defaultVisible);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<string | null>(null);

  const closePanel = useCallback(() => setPanel(null), []);
  useClickOutside(
    [columnsMenuRef, exportMenuRef, moreMenuRef],
    panel === "columns" || panel === "export" || panel === "more",
    closePanel,
  );

  useEffect(() => {
    if (!panel) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePanel();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closePanel, panel]);

  useEffect(() => {
    if (resetFiltersNonce === undefined) return;
    setQuery("");
    setColumnFilters({});
    setPage(1);
    setPageJump("");
  }, [resetFiltersNonce]);

  const columnFilterKey = useMemo(
    () => JSON.stringify(columnFilters),
    [columnFilters],
  );

  useEffect(() => {
    setPage(1);
    setPageJump("");
  }, [query, columnFilterKey]);

  const records = useMemo(
    () =>
      rows.map((cells, index) => {
        const textCells = cells.map(nodeText);
        return {
          id: rowIds?.[index] ?? String(index),
          cells,
          textCells,
          searchText:
            searchValues?.[index] ?? textCells.filter(Boolean).join(" "),
          sortValues: sortValues?.[index] ?? {},
        };
      }),
    [rowIds, rows, searchValues, sortValues],
  );

  const filterMeta = useMemo(
    () =>
      Object.fromEntries(
        normalizedColumns.map((column, index) => {
          const options =
            column.filterOptions ??
            uniqueCellValues(records.map((record) => record.textCells[index]));
          return [
            column.id,
            { options, exact: usesSelectFilter(column, options) },
          ];
        }),
      ),
    [normalizedColumns, records],
  );

  const filtered = useMemo(() => {
    const globalQuery = query.trim().toLocaleLowerCase();
    return records.filter((record) => {
      if (
        globalQuery &&
        !record.searchText.toLocaleLowerCase().includes(globalQuery)
      ) {
        return false;
      }
      return normalizedColumns.every((column, index) => {
        const filter = columnFilters[column.id]?.trim().toLocaleLowerCase();
        if (!filter) return true;
        const cell = record.textCells[index]?.toLocaleLowerCase() ?? "";
        return filterMeta[column.id]?.exact
          ? cell === filter
          : cell.includes(filter);
      });
    });
  }, [columnFilters, filterMeta, normalizedColumns, query, records]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const columnIndex = normalizedColumns.findIndex(
      (column) => column.id === sort.columnId,
    );
    return [...filtered].sort((left, right) => {
      const leftValue =
        left.sortValues[sort.columnId] ?? left.textCells[columnIndex] ?? "";
      const rightValue =
        right.sortValues[sort.columnId] ?? right.textCells[columnIndex] ?? "";
      const result = compareValues(leftValue ?? "", rightValue ?? "");
      return sort.direction === "asc" ? result : -result;
    });
  }, [filtered, normalizedColumns, sort]);

  const totalPages = serverMode
    ? Math.max(1, serverPagination!.totalPages)
    : enabled.pagination
      ? Math.max(1, Math.ceil(sorted.length / pageSize))
      : 1;
  const safePage = serverMode
    ? serverPagination!.page
    : Math.min(page, totalPages);
  const effectivePageSize = serverMode ? serverPagination!.pageSize : pageSize;
  const viewportPageSize = enabled.pagination ? effectivePageSize : 0;
  const displayed =
    enabled.pagination && !serverMode
      ? sorted.slice(
          (safePage - 1) * effectivePageSize,
          safePage * effectivePageSize,
        )
      : sorted;
  const visibleColumns = normalizedColumns.filter(
    (column) => visible[column.id],
  );
  const selected = selectedRowIds ? new Set(selectedRowIds) : internalSelected;
  const activeFilters = useMemo(
    () =>
      normalizedColumns
        .map((column) => ({
          column,
          value: columnFilters[column.id]?.trim() ?? "",
        }))
        .filter((entry) => entry.value),
    [columnFilters, normalizedColumns],
  );
  const hasFilters = activeFilters.length > 0 || query.trim().length > 0;
  const hasMoreActions = enabled.refresh || enabled.copy || enabled.print;
  const isFiltered = filtered.length !== records.length;
  const toolbarEnabled =
    enabled.search ||
    enabled.filters ||
    enabled.columnVisibility ||
    enabled.density ||
    enabled.export ||
    enabled.copy ||
    enabled.print ||
    enabled.refresh ||
    Boolean(toolbar) ||
    Boolean(createAction);
  const emptyMessage =
    isFiltered && sorted.length === 0
      ? (noResults ?? labels["noResults"] ?? formatLabel("grid.noResults"))
      : empty;
  const allPageSelected =
    displayed.length > 0 &&
    displayed.every((record) => selected.has(record.id));
  const somePageSelected =
    displayed.some((record) => selected.has(record.id)) && !allPageSelected;

  useEffect(() => {
    if (serverPagination) {
      setPageSize(serverPagination.pageSize);
    }
  }, [serverPagination?.pageSize]);

  useEffect(() => {
    if (!serverMode) {
      setPageSize(initialPageSize);
    }
  }, [initialPageSize, serverMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (serverMode) return;
    setPage((current) => Math.min(current, totalPages));
  }, [serverMode, totalPages]);

  useEffect(() => {
    setPageJump(String(page));
  }, [page]);

  function showToast(message: string) {
    setToast(message);
  }

  function pushPage(targetPage: number, targetPageSize?: number) {
    if (!serverMode) {
      setPage(targetPage);
      if (targetPageSize != null) setPageSize(targetPageSize);
      return;
    }
    onServerPageChange?.(
      targetPage,
      targetPageSize ?? serverPagination!.pageSize,
    );
  }

  function togglePanel(next: Panel) {
    setPanel((current) => (current === next ? null : next));
  }

  function toggleSort(column: DataGridColumn) {
    if (!enabled.sorting || column.sortable === false) return;
    setSort((current) => {
      if (!current || current.columnId !== column.id) {
        return { columnId: column.id, direction: "asc" };
      }
      if (current.direction === "asc") {
        return { columnId: column.id, direction: "desc" };
      }
      return null;
    });
  }

  function toggleSelection(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setInternalSelected(next);
    onSelectionChange?.([...next]);
  }

  function toggleDisplayed(checked: boolean) {
    const next = new Set(selected);
    displayed.forEach((record) =>
      checked ? next.add(record.id) : next.delete(record.id),
    );
    setInternalSelected(next);
    onSelectionChange?.([...next]);
  }

  function clearSelection() {
    setInternalSelected(new Set());
    onSelectionChange?.([]);
  }

  function submitPageJump() {
    const parsed = Number.parseInt(pageJump.trim(), 10);
    if (!Number.isFinite(parsed)) {
      setPageJump(String(safePage));
      return;
    }
    pushPage(Math.min(totalPages, Math.max(1, parsed)));
  }

  function clearFilter(columnId: string) {
    setColumnFilters((current) => {
      const next = { ...current };
      delete next[columnId];
      return next;
    });
    setPage(1);
  }

  function exportPayload() {
    const exportColumns = normalizedColumns.filter(
      (column) => visible[column.id],
    );
    const data = sorted.map((record) =>
      Object.fromEntries(
        exportColumns.map((column) => {
          const index = normalizedColumns.findIndex(
            (candidate) => candidate.id === column.id,
          );
          return [column.label, record.textCells[index] ?? ""];
        }),
      ),
    );
    return { exportColumns, data };
  }

  function exportTable() {
    const { exportColumns, data } = exportPayload();
    const columns = exportColumns.map((column) => column.label);
    const rows = data.map((record) =>
      columns.map((column) => String(record[column] ?? "")),
    );
    return { columns, rows };
  }

  function exportRows(kind: "excel" | "pdf") {
    const { columns, rows } = exportTable();
    if (kind === "pdf") {
      const opened = openPdfExport(exportFilename, columns, rows);
      showToast(opened ? labels.exportedPdf : labels.exportFailed);
      setPanel(null);
      return;
    }
    downloadFile(
      toExcelWorkbook(columns, rows),
      "application/vnd.ms-excel;charset=utf-8",
      `${exportFilename}.xls`,
    );
    showToast(labels["exportedExcel"] ?? formatLabel("grid.exportedExcel"));
    setPanel(null);
  }

  async function copyRows() {
    const { exportColumns, data } = exportPayload();
    const text = [
      exportColumns.map((column) => column.label).join("\t"),
      ...data.map((record) =>
        exportColumns
          .map((column) => String(record[column.label] ?? ""))
          .join("\t"),
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast(labels["copied"] ?? formatLabel("grid.copied"));
    } catch {
      showToast(labels["copyFailed"] ?? formatLabel("grid.copyFailed"));
    }
    setPanel(null);
  }

  function resetGrid() {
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
  }

  const pages = pageNumbers(safePage, totalPages);
  const serverTotalItems = serverPagination?.totalItems ?? 0;
  const rangeFrom = serverMode
    ? serverTotalItems
      ? (safePage - 1) * effectivePageSize + 1
      : 0
    : sorted.length
      ? (safePage - 1) * effectivePageSize + 1
      : 0;
  const rangeTo = serverMode
    ? Math.min(safePage * effectivePageSize, serverTotalItems)
    : Math.min(safePage * effectivePageSize, sorted.length);
  const rangeTotal = serverMode ? serverTotalItems : sorted.length;
  const canGoPrevious = serverMode
    ? serverPagination!.hasPreviousPage
    : safePage > 1;
  const canGoNext = serverMode
    ? serverPagination!.hasNextPage
    : safePage < totalPages;
  const fillerCount =
    enabled.pagination && !serverMode && !loading
      ? Math.max(0, viewportPageSize - (displayed.length || 0))
      : 0;
  const gridStyle = enabled.pagination
    ? ({
        "--agency-data-grid-page-size": String(viewportPageSize),
      } as CSSProperties)
    : undefined;

  return (
    <>
      <div
        className="agency-data-grid"
        data-density={density}
        data-paginated={enabled.pagination || undefined}
        data-loading={loading || undefined}
        data-total={serverMode ? serverTotalItems : rows.length}
        style={gridStyle}
      >
        {toast ? <GridToast message={toast} /> : null}

        <div className="agency-data-grid-shell card">
          {loading ? (
            <div className="agency-data-grid-loading-overlay">
              <p className="agency-data-grid-loading" role="status">
                {labels.loading}
              </p>
            </div>
          ) : null}
          {toolbarEnabled ? (
            <div className="agency-data-grid-toolbar no-print">
              <div className="agency-data-grid-toolbar-start">
                {enabled.search ? (
                  <label className="agency-data-grid-search">
                    <span className="agency-sr-only">
                      {labels["search"] ?? formatLabel("grid.search")}
                    </span>
                    <input
                      className="agency-data-grid-search-input"
                      type="search"
                      value={query}
                      disabled={loading}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setPage(1);
                      }}
                      placeholder={
                        labels["search"] ?? formatLabel("grid.search")
                      }
                    />
                    {query ? (
                      <button
                        type="button"
                        className="agency-data-grid-search-clear"
                        onClick={() => {
                          setQuery("");
                          setPage(1);
                        }}
                        aria-label={
                          labels["clearSearch"] ??
                          formatLabel("grid.clearSearch")
                        }
                      >
                        <GridIcon name="close" />
                      </button>
                    ) : null}
                  </label>
                ) : null}
                {toolbar}
              </div>

              <div className="agency-data-grid-toolbar-end">
                {createAction ? (
                  <div className="agency-data-grid-create">{createAction}</div>
                ) : null}
                <p
                  className="agency-data-grid-meta agency-sr-only"
                  aria-live="polite"
                >
                  {loading
                    ? (labels["loading"] ?? formatLabel("common.loading"))
                    : isFiltered
                      ? formatLabel("grid.filteredCount", {
                          count: sorted.length,
                          total: records.length,
                        })
                      : formatLabel("grid.recordCount", {
                          count: records.length,
                        })}
                </p>
                <div className="agency-data-grid-toolbar-cluster">
                  {enabled.filters ? (
                    <ToolbarButton
                      label={labels["filters"] ?? formatLabel("grid.filters")}
                      icon={<GridIcon name="filter" />}
                      active={activeFilters.length > 0}
                      pressed={panel === "filters"}
                      badge={activeFilters.length || undefined}
                      onClick={() => togglePanel("filters")}
                      className="agency-data-grid-toolbar-btn-text"
                    />
                  ) : null}

                  {enabled.columnVisibility ? (
                    <div className="relative" ref={columnsMenuRef}>
                      <ToolbarButton
                        label={labels["columns"] ?? formatLabel("grid.columns")}
                        icon={<GridIcon name="columns" />}
                        pressed={panel === "columns"}
                        onClick={() => togglePanel("columns")}
                      />
                      {panel === "columns" ? (
                        <DropdownPanel>
                          <p className="agency-data-grid-dropdown-title">
                            {labels.toggleColumns}
                          </p>
                          <div className="agency-data-grid-column-list">
                            {normalizedColumns.map((column) => {
                              const checked = visible[column.id] !== false;
                              const lastVisible =
                                checked &&
                                visibleColumns.length === 1 &&
                                visibleColumns[0]?.id === column.id;
                              return (
                                <label
                                  key={column.id}
                                  className="agency-data-grid-column-item"
                                >
                                  <GridCheckbox
                                    checked={checked}
                                    label={column.label}
                                    onChange={(next) => {
                                      if (!next && lastVisible) return;
                                      setVisible((current) => ({
                                        ...current,
                                        [column.id]: next,
                                      }));
                                    }}
                                  />
                                  <span>{column.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </DropdownPanel>
                      ) : null}
                    </div>
                  ) : null}

                  {enabled.density ? (
                    <ToolbarButton
                      label={
                        density === "comfortable"
                          ? (labels["compact"] ?? formatLabel("grid.compact"))
                          : (labels["comfortable"] ??
                            formatLabel("grid.comfortable"))
                      }
                      icon={
                        <GridIcon
                          name={density === "comfortable" ? "dense" : "comfort"}
                        />
                      }
                      onClick={() =>
                        setDensity((current) =>
                          current === "comfortable" ? "compact" : "comfortable",
                        )
                      }
                    />
                  ) : null}

                  {enabled.export ? (
                    <div className="relative" ref={exportMenuRef}>
                      <ToolbarButton
                        label={labels["export"] ?? formatLabel("grid.export")}
                        icon={<GridIcon name="download" />}
                        pressed={panel === "export"}
                        onClick={() => togglePanel("export")}
                        className="agency-data-grid-toolbar-btn-text"
                      />
                      {panel === "export" ? (
                        <DropdownPanel className="agency-data-grid-export-menu">
                          <button
                            type="button"
                            className="agency-data-grid-menu-item"
                            onClick={() => exportRows("excel")}
                          >
                            <GridIcon name="excel" />
                            {labels.exportExcel}
                          </button>
                          <button
                            type="button"
                            className="agency-data-grid-menu-item"
                            onClick={() => exportRows("pdf")}
                          >
                            <GridIcon name="pdf" />
                            {labels.exportPdf}
                          </button>
                        </DropdownPanel>
                      ) : null}
                    </div>
                  ) : null}

                  {hasMoreActions ? (
                    <div className="relative" ref={moreMenuRef}>
                      <ToolbarButton
                        label={
                          labels["moreActions"] ??
                          formatLabel("grid.moreActions")
                        }
                        icon={<GridIcon name="more" />}
                        pressed={panel === "more"}
                        onClick={() => togglePanel("more")}
                      />
                      {panel === "more" ? (
                        <DropdownPanel className="agency-data-grid-export-menu">
                          {enabled.refresh ? (
                            <button
                              type="button"
                              className="agency-data-grid-menu-item"
                              onClick={() => {
                                resetGrid();
                                setPanel(null);
                              }}
                            >
                              <GridIcon name="refresh" />
                              {labels.refresh}
                            </button>
                          ) : null}
                          {enabled.copy ? (
                            <button
                              type="button"
                              className="agency-data-grid-menu-item"
                              onClick={() => void copyRows()}
                            >
                              <GridIcon name="copy" />
                              {labels.copy}
                            </button>
                          ) : null}
                          {enabled.print ? (
                            <button
                              type="button"
                              className="agency-data-grid-menu-item"
                              onClick={() => {
                                window.print();
                                setPanel(null);
                              }}
                            >
                              <GridIcon name="print" />
                              {labels.print}
                            </button>
                          ) : null}
                        </DropdownPanel>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {panel === "filters" ? (
            <div className="agency-data-grid-filters no-print">
              <div className="agency-data-grid-filters-head">
                <h3 className="agency-data-grid-filters-title">
                  {labels["filters"] ?? formatLabel("grid.filters")}
                </h3>
                <button
                  type="button"
                  className="agency-button agency-button--ghost agency-button--sm agency-data-grid-filters-reset"
                  onClick={() => {
                    setColumnFilters({});
                    setPage(1);
                  }}
                >
                  {labels["resetFilters"] ?? formatLabel("grid.resetFilters")}
                </button>
              </div>
              <div className="agency-data-grid-filters-grid">
                {normalizedColumns
                  .filter((column) => column.filterable !== false)
                  .map((column) => {
                    const meta = filterMeta[column.id];
                    return (
                      <label
                        key={column.id}
                        className="agency-data-grid-filter-field"
                      >
                        <span className="label">{column.label}</span>
                        {column.filter === "text" ? (
                          <input
                            className="field"
                            value={columnFilters[column.id] ?? ""}
                            placeholder={
                              labels["filterPlaceholder"] ??
                              formatLabel("grid.filterPlaceholder")
                            }
                            onChange={(event) => {
                              setColumnFilters((current) => ({
                                ...current,
                                [column.id]: event.target.value,
                              }));
                              setPage(1);
                            }}
                          />
                        ) : (
                          <DataGridSelect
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
                          />
                        )}
                      </label>
                    );
                  })}
              </div>
            </div>
          ) : null}

          {hasFilters && panel !== "filters" ? (
            <div className="agency-data-grid-chips no-print">
              {query.trim() ? (
                <button
                  type="button"
                  className="agency-data-grid-chip"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                >
                  <span>
                    {labels["search"] ?? formatLabel("grid.search")}:{" "}
                    {query.trim()}
                  </span>
                  <GridIcon name="close" className="h-3.5 w-3.5" />
                </button>
              ) : null}
              {activeFilters.map(({ column, value }) => (
                <button
                  key={column.id}
                  type="button"
                  className="agency-data-grid-chip"
                  onClick={() => clearFilter(column.id)}
                >
                  <span>
                    {column.label}: {value}
                  </span>
                  <GridIcon name="close" className="h-3.5 w-3.5" />
                </button>
              ))}
              <button
                type="button"
                className="agency-data-grid-chip agency-data-grid-chip-clear"
                onClick={() => {
                  setQuery("");
                  setColumnFilters({});
                  setPage(1);
                }}
              >
                {labels["clearAllFilters"] ??
                  formatLabel("grid.clearAllFilters")}
              </button>
            </div>
          ) : null}

          {enabled.selection && selected.size ? (
            <div className="agency-data-grid-bulk no-print">
              <span className="agency-data-grid-bulk-count">
                {formatLabel("grid.selected", { count: selected.size })}
              </span>
              <div className="agency-data-grid-bulk-actions">
                {bulkActions}
                <button
                  type="button"
                  className="agency-button agency-button--ghost agency-button--sm"
                  onClick={clearSelection}
                >
                  {labels["clearSelection"] ??
                    formatLabel("grid.clearSelection")}
                </button>
              </div>
            </div>
          ) : null}

          <div className="agency-data-grid-table-wrap table-scroll">
            <table
              className="agency-data-grid-table"
              aria-labelledby={caption ? `${gridId}-caption` : undefined}
            >
              {caption ? (
                <caption id={`${gridId}-caption`} className="agency-sr-only">
                  {caption}
                </caption>
              ) : null}
              <thead>
                <tr>
                  {enabled.selection ? (
                    <th
                      scope="col"
                      className="agency-data-grid-head agency-data-grid-head-check"
                    >
                      <GridCheckbox
                        checked={allPageSelected}
                        indeterminate={somePageSelected}
                        label={
                          labels["selectPage"] ?? formatLabel("grid.selectPage")
                        }
                        onChange={toggleDisplayed}
                      />
                    </th>
                  ) : null}
                  {enabled.rowNumbers ? (
                    <th
                      scope="col"
                      className="agency-data-grid-head agency-data-grid-head-num"
                    >
                      <span className="agency-data-grid-head-label">
                        {labels["rowNumber"] ?? formatLabel("grid.rowNumber")}
                      </span>
                    </th>
                  ) : null}
                  {visibleColumns.map((column) => {
                    const sortedColumn = sort?.columnId === column.id;
                    const sortable =
                      enabled.sorting && column.sortable !== false;
                    return (
                      <th
                        key={column.id}
                        scope="col"
                        aria-sort={
                          sortedColumn
                            ? sort.direction === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                        className={[
                          "agency-data-grid-head",
                          sortedColumn ? "is-sorted" : "",
                          column.align === "right"
                            ? "text-right"
                            : column.align === "center"
                              ? "text-center"
                              : "",
                          column.className ?? "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        style={{
                          width: column.width,
                          minWidth: column.minWidth,
                        }}
                      >
                        {sortable ? (
                          <button
                            type="button"
                            className={[
                              "agency-data-grid-sort-btn",
                              sortedColumn ? "is-sorted" : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            onClick={() => toggleSort(column)}
                          >
                            <span>{column.label}</span>
                            <GridIcon
                              name={
                                sortedColumn
                                  ? sort.direction === "asc"
                                    ? "sortAsc"
                                    : "sortDesc"
                                  : "sort"
                              }
                              className={[
                                "agency-data-grid-sort-icon",
                                sortedColumn ? "is-active" : "",
                              ].join(" ")}
                            />
                          </button>
                        ) : (
                          <span className="agency-data-grid-head-label">
                            {column.label}
                          </span>
                        )}
                      </th>
                    );
                  })}
                  {hasActions ? (
                    <th
                      scope="col"
                      className="agency-data-grid-head agency-data-grid-head-action"
                    >
                      <span className="agency-sr-only">
                        {labels["actions"] ?? formatLabel("grid.actions")}
                      </span>
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <SkeletonRows
                    columns={visibleColumns.length}
                    selection={enabled.selection}
                    rowNumbers={enabled.rowNumbers}
                    actions={hasActions}
                    density={density}
                    count={
                      enabled.pagination
                        ? viewportPageSize
                        : Math.min(viewportPageSize || initialPageSize, 5)
                    }
                  />
                ) : displayed.length ? (
                  displayed.map((record, rowIndex) => {
                    const isSelected = selected.has(record.id);
                    return (
                      <tr
                        key={record.id}
                        data-selected={isSelected || undefined}
                        className={[
                          "agency-data-grid-row",
                          onRowClick ? "is-clickable" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={
                          onRowClick ? () => onRowClick(record.id) : undefined
                        }
                      >
                        {enabled.selection ? (
                          <td
                            className="agency-data-grid-cell agency-data-grid-cell-check"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <GridCheckbox
                              checked={isSelected}
                              label={
                                labels["selectRow"] ??
                                formatLabel("grid.selectRow")
                              }
                              onChange={() => toggleSelection(record.id)}
                            />
                          </td>
                        ) : null}
                        {enabled.rowNumbers ? (
                          <td
                            className={[
                              "agency-data-grid-cell agency-data-grid-cell-num",
                              density === "compact" ? "is-compact" : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                          >
                            {rowNumberAt(
                              rowIndex,
                              enabled.pagination,
                              safePage,
                              effectivePageSize,
                            )}
                          </td>
                        ) : null}
                        {visibleColumns.map((column) => {
                          const cellIndex = normalizedColumns.findIndex(
                            (candidate) => candidate.id === column.id,
                          );
                          return (
                            <td
                              key={column.id}
                              className={[
                                "agency-data-grid-cell",
                                density === "compact" ? "is-compact" : "",
                                column.align === "right"
                                  ? "text-right"
                                  : column.align === "center"
                                    ? "text-center"
                                    : "",
                                column.className ?? "",
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              {record.cells[cellIndex]}
                            </td>
                          );
                        })}
                        {hasActions ? (
                          <td
                            className="agency-data-grid-cell agency-data-grid-cell-action"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <div className="agency-data-grid-actions">
                              {showView && resolvedViewHref ? (
                                <LinkComponent
                                  href={resolveRowHref(
                                    resolvedViewHref,
                                    record.id,
                                  )}
                                  className="agency-data-grid-action"
                                  data-action="view"
                                  aria-label={
                                    labels["view"] ?? formatLabel("grid.view")
                                  }
                                  title={
                                    labels["view"] ?? formatLabel("grid.view")
                                  }
                                >
                                  <GridIcon name="view" />
                                </LinkComponent>
                              ) : null}
                              {showEdit && onEditRow ? (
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
                              ) : null}
                            </div>
                          </td>
                        ) : null}
                      </tr>
                    );
                  })
                ) : null}
                {!loading && displayed.length ? (
                  <FillerRows
                    columns={visibleColumns.length}
                    selection={enabled.selection}
                    rowNumbers={enabled.rowNumbers}
                    actions={hasActions}
                    density={density}
                    count={fillerCount}
                  />
                ) : null}
                {!loading && !displayed.length ? (
                  <tr>
                    <td
                      className="agency-data-grid-empty"
                      colSpan={
                        visibleColumns.length +
                        (enabled.selection ? 1 : 0) +
                        (enabled.rowNumbers ? 1 : 0) +
                        (hasActions ? 1 : 0)
                      }
                    >
                      <div className="agency-data-grid-empty-state">
                        <span className="agency-data-grid-empty-icon">
                          <GridIcon name="empty" className="h-6 w-6" />
                        </span>
                        <p>{emptyMessage}</p>
                        {hasFilters ? (
                          <button
                            type="button"
                            className="agency-button agency-button--ghost agency-button--sm"
                            onClick={() => {
                              setQuery("");
                              setColumnFilters({});
                              setPage(1);
                            }}
                          >
                            {labels["clearAllFilters"] ??
                              formatLabel("grid.clearAllFilters")}
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          {enabled.pagination ? (
            <div className="agency-data-grid-footer no-print">
              <div className="agency-data-grid-range-group">
                <p className="agency-data-grid-range">
                  {loading
                    ? (labels["loading"] ?? formatLabel("common.loading"))
                    : isFiltered && !serverMode
                      ? formatLabel("grid.rangeFiltered", {
                          from: rangeFrom,
                          to: rangeTo,
                          total: rangeTotal,
                          all: records.length,
                        })
                      : formatLabel("grid.range", {
                          from: rangeFrom,
                          to: rangeTo,
                          total: rangeTotal,
                        })}
                </p>
                {!loading && totalPages > 1 ? (
                  <p className="agency-data-grid-page-label">
                    {formatLabel("grid.page", {
                      page: safePage,
                      total: totalPages,
                    })}
                  </p>
                ) : null}
              </div>
              <div className="agency-data-grid-pagination">
                <label className="agency-data-grid-page-size">
                  <span>
                    {labels["rowsPerPage"] ?? formatLabel("grid.rowsPerPage")}
                  </span>
                  <DataGridSelect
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
                  />
                </label>
                <div className="agency-data-grid-page-controls">
                  <button
                    type="button"
                    className="agency-data-grid-page-btn"
                    disabled={!canGoPrevious || loading}
                    onClick={() => pushPage(1)}
                    aria-label={
                      labels["firstPage"] ?? formatLabel("grid.firstPage")
                    }
                  >
                    <GridIcon name="first" />
                  </button>
                  <button
                    type="button"
                    className="agency-data-grid-page-btn"
                    disabled={!canGoPrevious || loading}
                    onClick={() => pushPage(Math.max(1, safePage - 1))}
                    aria-label={
                      labels["previousPage"] ?? formatLabel("grid.previousPage")
                    }
                  >
                    <GridIcon name="prev" />
                  </button>
                  <div className="agency-data-grid-page-numbers">
                    {pages.map((entry, index) =>
                      entry === "ellipsis" ? (
                        <span
                          key={`ellipsis-${index}`}
                          className="agency-data-grid-page-ellipsis"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={entry}
                          type="button"
                          className={[
                            "agency-data-grid-page-number",
                            entry === safePage ? "is-active" : "",
                          ].join(" ")}
                          disabled={loading}
                          aria-current={entry === safePage ? "page" : undefined}
                          onClick={() => pushPage(entry)}
                        >
                          {entry}
                        </button>
                      ),
                    )}
                  </div>
                  <button
                    type="button"
                    className="agency-data-grid-page-btn"
                    disabled={!canGoNext || loading}
                    onClick={() => pushPage(Math.min(totalPages, safePage + 1))}
                    aria-label={
                      labels["nextPage"] ?? formatLabel("grid.nextPage")
                    }
                  >
                    <GridIcon name="next" />
                  </button>
                  <button
                    type="button"
                    className="agency-data-grid-page-btn"
                    disabled={!canGoNext || loading}
                    onClick={() => pushPage(totalPages)}
                    aria-label={
                      labels["lastPage"] ?? formatLabel("grid.lastPage")
                    }
                  >
                    <GridIcon name="last" />
                  </button>
                </div>
                {totalPages > 1 ? (
                  <form
                    className="agency-data-grid-page-jump"
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitPageJump();
                    }}
                  >
                    <label className="agency-data-grid-page-jump-label">
                      <span className="agency-sr-only">
                        {labels["goToPage"] ?? formatLabel("grid.goToPage")}
                      </span>
                      <input
                        className="field agency-data-grid-page-jump-input"
                        type="number"
                        min={1}
                        max={totalPages}
                        inputMode="numeric"
                        value={pageJump}
                        disabled={loading}
                        aria-label={
                          labels["goToPage"] ?? formatLabel("grid.goToPage")
                        }
                        onChange={(event) => setPageJump(event.target.value)}
                        onBlur={submitPageJump}
                      />
                    </label>
                    <button
                      type="submit"
                      className="agency-button agency-button--ghost agency-button--sm agency-data-grid-page-jump-btn"
                      disabled={loading}
                    >
                      {labels["goToPageAction"] ??
                        formatLabel("grid.goToPageAction")}
                    </button>
                  </form>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

export const DataTable = DataGrid;
