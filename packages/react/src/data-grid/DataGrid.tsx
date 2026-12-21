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
import { Button } from "../components/button.js";
import { Input } from "../components/input.js";
import { Select } from "../components/select.js";
import { Tag } from "../components/tag.js";
import { Checkbox } from "../interactive/checkbox.js";
import type { DataGridLabels } from "./labels.js";
import { DEFAULT_LABELS } from "./labels.js";
import { gridLabel, useDataGridLabels } from "../intl/grid-labels.js";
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
  DEFAULT_QUERY,
  type DataGridColumn,
  type DataGridDensity,
  type DataGridFeatures,
  type DataGridProps,
  type DataGridQuery,
  type DataGridSort,
  type Panel,
} from "./types.js";

export type {
  DataGridColumn,
  DataGridDensity,
  DataGridFeatures,
  DataGridMobileView,
  DataGridProps,
  DataGridQuery,
  DataGridSort,
  DataGridServerPagination,
} from "./types.js";
export { DEFAULT_QUERY } from "./types.js";
export type { DataGridLabels } from "./labels.js";
export { DEFAULT_LABELS } from "./labels.js";

const SEARCH_DEBOUNCE_MS = 250;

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

function useMobileViewport(breakpoint: number, enabled: boolean) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (!enabled || typeof window === "undefined" || !window.matchMedia) {
      setIsMobile(false);
      return;
    }
    const media = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [breakpoint, enabled]);
  return enabled && isMobile;
}

function GridToast({ message }: { message: string }) {
  return (
    <div className="agency-data-grid-toast" role="status" aria-live="polite">
      <GridIcon name="check" className="h-4 w-4 text-ok" />
      <span>{message}</span>
    </div>
  );
}

function ToolbarIconButton({
  active,
  pressed,
  label,
  icon,
  onClick,
  className,
  badge,
}: {
  active?: boolean;
  pressed?: boolean;
  label: string;
  icon: ReactNode;
  onClick: () => void;
  className?: string;
  badge?: number;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active || pressed ? "secondary" : "ghost"}
      className={cx("agency-data-grid-toolbar-btn", className)}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      aria-expanded={pressed}
      onClick={onClick}
      leadingIcon={icon}
    >
      <span className="agency-data-grid-toolbar-label">{label}</span>
      {badge ? <span className="agency-data-grid-badge">{badge}</span> : null}
    </Button>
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
    <div className={cx("agency-data-grid-dropdown", className)}>{children}</div>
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
            <td className="agency-data-grid-cell agency-data-grid-cell-check">
              <span className="agency-data-grid-filler-block" />
            </td>
          ) : null}
          {rowNumbers ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-num">
              <span className="agency-data-grid-filler-block" />
            </td>
          ) : null}
          {Array.from({ length: columns }, (__, col) => (
            <td
              key={col}
              className={cx(
                "agency-data-grid-cell",
                density === "compact" && "is-compact",
              )}
            >
              <span className="agency-data-grid-filler-block" />
            </td>
          ))}
          {actions ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-action">
              <span className="agency-data-grid-filler-block" />
            </td>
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
          key={`skeleton-${row}`}
          className="agency-data-grid-row"
          aria-hidden
        >
          {selection ? (
            <td className="agency-data-grid-cell agency-data-grid-cell-check">
              <div className="skeleton mx-auto h-4 w-4 rounded" />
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
              className={cx(
                "agency-data-grid-cell",
                density === "compact" && "is-compact",
              )}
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

function nextSortState(current: DataGridSort, columnId: string): DataGridSort {
  if (!current || current.columnId !== columnId) {
    return { columnId, direction: "asc" };
  }
  if (current.direction === "asc") {
    return { columnId, direction: "desc" };
  }
  return null;
}

function isStatusColumn(column: DataGridColumn) {
  return (
    /status|state|lifecycle/i.test(column.id) || /status/i.test(column.label)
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
  query: queryProp,
  onQueryChange,
  totalItems: totalItemsProp,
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
  density: densityProp,
  defaultDensity = "comfortable",
  onDensityChange,
  showDensityToggle = false,
  mobileView = "cards",
  mobileBreakpoint = 767,
  mobilePrimaryColumnId,
}: DataGridProps) {
  const labels = useDataGridLabels(labelsProp);
  const serverMode = queryProp != null;
  const legacyServerPage = !serverMode && Boolean(serverPagination);
  const gridId = useId();
  const cardsEnabled = mobileView === "cards";
  const isMobileViewport = useMobileViewport(mobileBreakpoint, cardsEnabled);
  const enabled = {
    ...DEFAULT_FEATURES,
    ...features,
    density: Boolean(features?.density) || showDensityToggle,
  };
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

  const [localSearch, setLocalSearch] = useState("");
  const [searchDraft, setSearchDraft] = useState(queryProp?.search ?? "");
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>(
    {},
  );
  const [sort, setSort] = useState<DataGridSort>(null);
  const [page, setPage] = useState(1);
  const [pageJump, setPageJump] = useState("");
  const [pageSize, setPageSize] = useState(
    queryProp?.pageSize ?? serverPagination?.pageSize ?? initialPageSize,
  );
  const [internalSelected, setInternalSelected] = useState<Set<string>>(
    new Set(),
  );
  const [uncontrolledDensity, setUncontrolledDensity] =
    useState<DataGridDensity>(defaultDensity);
  const density = densityProp ?? uncontrolledDensity;
  const setDensity = useCallback(
    (
      next: DataGridDensity | ((current: DataGridDensity) => DataGridDensity),
    ) => {
      const resolved =
        typeof next === "function"
          ? next(densityProp ?? uncontrolledDensity)
          : next;
      if (densityProp === undefined) setUncontrolledDensity(resolved);
      onDensityChange?.(resolved);
    },
    [densityProp, onDensityChange, uncontrolledDensity],
  );
  const [visible, setVisible] =
    useState<Record<string, boolean>>(defaultVisible);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeQuery: DataGridQuery = serverMode
    ? queryProp!
    : {
        search: localSearch,
        sort,
        filters: columnFilters,
        page,
        pageSize,
      };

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
    if (serverMode) {
      setSearchDraft(queryProp!.search);
    }
  }, [serverMode, queryProp?.search]);

  useEffect(() => {
    if (resetFiltersNonce === undefined) return;
    if (serverMode) {
      const next: DataGridQuery = {
        ...queryProp!,
        search: "",
        filters: {},
        page: 1,
      };
      setSearchDraft("");
      onQueryChange?.(next);
      return;
    }
    setLocalSearch("");
    setSearchDraft("");
    setColumnFilters({});
    setPage(1);
    setPageJump("");
  }, [resetFiltersNonce]);

  const columnFilterKey = useMemo(
    () => JSON.stringify(activeQuery.filters),
    [activeQuery.filters],
  );

  useEffect(() => {
    if (serverMode) return;
    setPage(1);
    setPageJump("");
  }, [localSearch, columnFilterKey, serverMode]);

  function emitQuery(patch: Partial<DataGridQuery>) {
    const base = serverMode
      ? queryProp!
      : {
          search: localSearch,
          sort,
          filters: columnFilters,
          page,
          pageSize,
        };
    const next: DataGridQuery = {
      ...base,
      ...patch,
      filters: patch.filters ?? base.filters,
    };

    if (serverMode) {
      onQueryChange?.(next);
      if (patch.page != null || patch.pageSize != null) {
        onServerPageChange?.(next.page, next.pageSize);
      }
      return;
    }

    if (patch.search != null) setLocalSearch(patch.search);
    if (patch.sort !== undefined) setSort(patch.sort);
    if (patch.filters != null) setColumnFilters(patch.filters);
    if (patch.page != null) setPage(patch.page);
    if (patch.pageSize != null) setPageSize(patch.pageSize);

    if (legacyServerPage && (patch.page != null || patch.pageSize != null)) {
      onServerPageChange?.(
        patch.page ?? serverPagination!.page,
        patch.pageSize ?? serverPagination!.pageSize,
      );
    }
  }

  useEffect(() => {
    if (!serverMode) {
      setSearchDraft(localSearch);
    }
  }, [localSearch, serverMode]);

  useEffect(() => {
    if (!enabled.search) return;
    const handle = window.setTimeout(() => {
      const nextSearch = searchDraft;
      if (serverMode) {
        if (nextSearch === queryProp!.search) return;
        emitQuery({ search: nextSearch, page: 1 });
        return;
      }
      if (nextSearch === localSearch) return;
      setLocalSearch(nextSearch);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
    // intentionally omit emitQuery / local state setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchDraft, enabled.search, serverMode, queryProp?.search, localSearch]);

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
            (serverMode
              ? (column.filterOptions ?? [])
              : uniqueCellValues(
                  records.map((record) => record.textCells[index]),
                ));
          return [
            column.id,
            { options, exact: usesSelectFilter(column, options) },
          ];
        }),
      ),
    [normalizedColumns, records, serverMode],
  );

  const filtered = useMemo(() => {
    if (serverMode) return records;
    const globalQuery = activeQuery.search.trim().toLocaleLowerCase();
    return records.filter((record) => {
      if (
        globalQuery &&
        !record.searchText.toLocaleLowerCase().includes(globalQuery)
      ) {
        return false;
      }
      return normalizedColumns.every((column, index) => {
        const filter = activeQuery.filters[column.id]
          ?.trim()
          .toLocaleLowerCase();
        if (!filter) return true;
        const cell = record.textCells[index]?.toLocaleLowerCase() ?? "";
        return filterMeta[column.id]?.exact
          ? cell === filter
          : cell.includes(filter);
      });
    });
  }, [
    activeQuery.filters,
    activeQuery.search,
    filterMeta,
    normalizedColumns,
    records,
    serverMode,
  ]);

  const sorted = useMemo(() => {
    if (serverMode || !activeQuery.sort) return filtered;
    const columnIndex = normalizedColumns.findIndex(
      (column) => column.id === activeQuery.sort!.columnId,
    );
    return [...filtered].sort((left, right) => {
      const leftValue =
        left.sortValues[activeQuery.sort!.columnId] ??
        left.textCells[columnIndex] ??
        "";
      const rightValue =
        right.sortValues[activeQuery.sort!.columnId] ??
        right.textCells[columnIndex] ??
        "";
      const result = compareValues(leftValue ?? "", rightValue ?? "");
      return activeQuery.sort!.direction === "asc" ? result : -result;
    });
  }, [activeQuery.sort, filtered, normalizedColumns, serverMode]);

  const serverTotalItems =
    totalItemsProp ?? serverPagination?.totalItems ?? records.length;
  const totalPages = serverMode
    ? Math.max(
        1,
        Math.ceil(serverTotalItems / Math.max(1, activeQuery.pageSize)),
      )
    : legacyServerPage
      ? Math.max(1, serverPagination!.totalPages)
      : enabled.pagination
        ? Math.max(1, Math.ceil(sorted.length / pageSize))
        : 1;
  const safePage = serverMode
    ? activeQuery.page
    : legacyServerPage
      ? serverPagination!.page
      : Math.min(page, totalPages);
  const effectivePageSize = serverMode
    ? activeQuery.pageSize
    : legacyServerPage
      ? serverPagination!.pageSize
      : pageSize;
  const viewportPageSize = enabled.pagination ? effectivePageSize : 0;
  const displayed =
    enabled.pagination && !serverMode && !legacyServerPage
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
          value: activeQuery.filters[column.id]?.trim() ?? "",
        }))
        .filter((entry) => entry.value),
    [activeQuery.filters, normalizedColumns],
  );
  const hasFilters =
    activeFilters.length > 0 || activeQuery.search.trim().length > 0;
  const hasMoreActions = enabled.refresh || enabled.copy || enabled.print;
  const isFiltered = serverMode
    ? hasFilters
    : filtered.length !== records.length;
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
    isFiltered && displayed.length === 0
      ? (noResults ?? labels.noResults)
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
    if (!serverMode && !legacyServerPage) {
      setPageSize(initialPageSize);
    }
  }, [initialPageSize, legacyServerPage, serverMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (serverMode || legacyServerPage) return;
    setPage((current) => Math.min(current, totalPages));
  }, [legacyServerPage, serverMode, totalPages]);

  useEffect(() => {
    setPageJump(String(safePage));
  }, [safePage]);

  function showToast(message: string) {
    setToast(message);
  }

  function pushPage(targetPage: number, targetPageSize?: number) {
    emitQuery({
      page: targetPage,
      ...(targetPageSize != null ? { pageSize: targetPageSize } : {}),
    });
  }

  function togglePanel(next: Panel) {
    setPanel((current) => (current === next ? null : next));
  }

  function toggleSort(column: DataGridColumn) {
    if (!enabled.sorting || column.sortable === false) return;
    emitQuery({
      sort: nextSortState(activeQuery.sort, column.id),
      page: 1,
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
    const next = { ...activeQuery.filters };
    delete next[columnId];
    emitQuery({ filters: next, page: 1 });
  }

  function clearAllFilters() {
    setSearchDraft("");
    emitQuery({ search: "", filters: {}, page: 1 });
  }

  function setFilterValue(columnId: string, value: string) {
    emitQuery({
      filters: { ...activeQuery.filters, [columnId]: value },
      page: 1,
    });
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
    const cols = exportColumns.map((column) => column.label);
    const exportRows = data.map((record) =>
      cols.map((column) => String(record[column] ?? "")),
    );
    return { columns: cols, rows: exportRows };
  }

  function exportRows(kind: "excel" | "pdf") {
    const { columns: cols, rows: exportRowsData } = exportTable();
    if (kind === "pdf") {
      const opened = openPdfExport(exportFilename, cols, exportRowsData);
      showToast(opened ? labels.exportedPdf : labels.exportFailed);
      setPanel(null);
      return;
    }
    downloadFile(
      toExcelWorkbook(cols, exportRowsData),
      "application/vnd.ms-excel;charset=utf-8",
      `${exportFilename}.xls`,
    );
    showToast(labels.exportedExcel);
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
      showToast(labels.copied);
    } catch {
      showToast(labels.copyFailed);
    }
    setPanel(null);
  }

  function resetGrid() {
    setSearchDraft("");
    if (serverMode) {
      onQueryChange?.({
        ...DEFAULT_QUERY,
        pageSize: queryProp!.pageSize || initialPageSize,
      });
    } else {
      setLocalSearch("");
      setColumnFilters({});
      setSort(null);
      setPage(1);
      setPageSize(initialPageSize);
    }
    setDensity("comfortable");
    setVisible(defaultVisible);
    setPanel(null);
    clearSelection();
    onRefresh?.();
  }

  const pages = pageNumbers(safePage, totalPages);
  const rangeFrom =
    serverMode || legacyServerPage
      ? serverTotalItems
        ? (safePage - 1) * effectivePageSize + 1
        : 0
      : sorted.length
        ? (safePage - 1) * effectivePageSize + 1
        : 0;
  const rangeTo =
    serverMode || legacyServerPage
      ? Math.min(safePage * effectivePageSize, serverTotalItems)
      : Math.min(safePage * effectivePageSize, sorted.length);
  const rangeTotal =
    serverMode || legacyServerPage ? serverTotalItems : sorted.length;
  const canGoPrevious = serverMode
    ? safePage > 1
    : legacyServerPage
      ? serverPagination!.hasPreviousPage
      : safePage > 1;
  const canGoNext = serverMode
    ? safePage < totalPages
    : legacyServerPage
      ? serverPagination!.hasNextPage
      : safePage < totalPages;
  const fillerCount =
    enabled.pagination && !serverMode && !legacyServerPage && !loading
      ? Math.max(0, viewportPageSize - (displayed.length || 0))
      : 0;
  const gridStyle = enabled.pagination
    ? ({
        "--agency-data-grid-page-size": String(viewportPageSize),
      } as CSSProperties)
    : undefined;

  const currentSort = activeQuery.sort;
  const primaryColumn =
    visibleColumns.find((column) => column.id === mobilePrimaryColumnId) ??
    visibleColumns[0];
  const statusColumn = visibleColumns.find(
    (column) => column.id !== primaryColumn?.id && isStatusColumn(column),
  );
  const detailColumns = visibleColumns.filter(
    (column) =>
      column.id !== primaryColumn?.id && column.id !== statusColumn?.id,
  );
  function renderRowActions(recordId: string) {
    if (!hasActions) return null;
    return (
      <div className="agency-data-grid-actions">
        {showView && resolvedViewHref ? (
          <LinkComponent
            href={resolveRowHref(resolvedViewHref, recordId)}
            className="agency-data-grid-action"
            data-action="view"
            aria-label={labels.view}
            title={labels.view}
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
            onClick={() => onEditRow(recordId)}
          >
            <GridIcon name="edit" />
          </button>
        ) : showEdit && editHref ? (
          <LinkComponent
            href={resolveRowHref(editHref, recordId)}
            className="agency-data-grid-action"
            data-action="edit"
            aria-label={labels.edit}
            title={labels.edit}
          >
            <GridIcon name="edit" />
          </LinkComponent>
        ) : null}
      </div>
    );
  }

  return (
    <>
      <div
        className="agency-data-grid"
        data-density={density}
        data-mobile-view={mobileView}
        data-mobile-active={isMobileViewport || undefined}
        data-paginated={enabled.pagination || undefined}
        data-loading={loading || undefined}
        data-server={serverMode || undefined}
        data-total={
          serverMode || legacyServerPage ? serverTotalItems : rows.length
        }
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
                  <div className="agency-data-grid-search">
                    <Input
                      type="search"
                      size="sm"
                      value={searchDraft}
                      disabled={loading}
                      placeholder={labels.search}
                      aria-label={labels.search}
                      className="agency-data-grid-search-input"
                      onChange={(event) => setSearchDraft(event.target.value)}
                    />
                    {searchDraft ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        iconOnly
                        className="agency-data-grid-search-clear"
                        aria-label={labels.clearSearch}
                        onClick={() => {
                          setSearchDraft("");
                          emitQuery({ search: "", page: 1 });
                        }}
                        leadingIcon={<GridIcon name="close" />}
                      />
                    ) : null}
                  </div>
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
                    ? labels.loading
                    : isFiltered
                      ? gridLabel(labels, "filteredCount", {
                          count: serverMode ? serverTotalItems : sorted.length,
                          total: serverMode ? serverTotalItems : records.length,
                        })
                      : gridLabel(labels, "recordCount", {
                          count: serverMode ? serverTotalItems : records.length,
                        })}
                </p>
                <div className="agency-data-grid-toolbar-cluster">
                  {enabled.filters ? (
                    <ToolbarIconButton
                      label={labels.filters}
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
                      <ToolbarIconButton
                        label={labels.columns}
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
                                <div
                                  key={column.id}
                                  className="agency-data-grid-column-item"
                                >
                                  <Checkbox
                                    size="sm"
                                    checked={checked}
                                    label={column.label}
                                    onChange={(event) => {
                                      const next = event.target.checked;
                                      if (!next && lastVisible) return;
                                      setVisible((current) => ({
                                        ...current,
                                        [column.id]: next,
                                      }));
                                    }}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </DropdownPanel>
                      ) : null}
                    </div>
                  ) : null}

                  {enabled.density ? (
                    <ToolbarIconButton
                      label={
                        density === "comfortable"
                          ? labels.compact
                          : labels.comfortable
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
                      <ToolbarIconButton
                        label={labels.export}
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
                      <ToolbarIconButton
                        label={labels.moreActions}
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
                  {labels.filters}
                </h3>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="agency-data-grid-filters-reset"
                  onClick={() => emitQuery({ filters: {}, page: 1 })}
                >
                  {labels.resetFilters}
                </Button>
              </div>
              <div className="agency-data-grid-filters-grid">
                {normalizedColumns
                  .filter((column) => column.filterable !== false)
                  .map((column) => {
                    const meta = filterMeta[column.id];
                    return (
                      <div
                        key={column.id}
                        className="agency-data-grid-filter-field"
                      >
                        {column.filter === "text" ? (
                          <Input
                            size="sm"
                            label={column.label}
                            value={activeQuery.filters[column.id] ?? ""}
                            placeholder={labels.filterPlaceholder}
                            onChange={(event) =>
                              setFilterValue(column.id, event.target.value)
                            }
                          />
                        ) : (
                          <Select
                            size="sm"
                            label={column.label}
                            value={activeQuery.filters[column.id] ?? ""}
                            options={[
                              { value: "", label: labels.allValues },
                              ...(meta?.options ?? []).map((option) => ({
                                value: option,
                                label: option,
                              })),
                            ]}
                            onValueChange={(next) =>
                              setFilterValue(column.id, next)
                            }
                          />
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          ) : null}

          {hasFilters && panel !== "filters" ? (
            <div className="agency-data-grid-chips no-print">
              {activeQuery.search.trim() ? (
                <Tag
                  size="sm"
                  tone="blue"
                  onRemove={() => {
                    setSearchDraft("");
                    emitQuery({ search: "", page: 1 });
                  }}
                >
                  {labels.search}: {activeQuery.search.trim()}
                </Tag>
              ) : null}
              {activeFilters.map(({ column, value }) => (
                <Tag
                  key={column.id}
                  size="sm"
                  tone="neutral"
                  onRemove={() => clearFilter(column.id)}
                >
                  {column.label}: {value}
                </Tag>
              ))}
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="agency-data-grid-chip-clear"
                onClick={clearAllFilters}
              >
                {labels.clearAllFilters}
              </Button>
            </div>
          ) : null}

          {enabled.selection && selected.size ? (
            <div className="agency-data-grid-bulk no-print">
              <span className="agency-data-grid-bulk-count">
                {gridLabel(labels, "selected", { count: selected.size })}
              </span>
              <div className="agency-data-grid-bulk-actions">
                {bulkActions}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearSelection}
                >
                  {labels.clearSelection}
                </Button>
              </div>
            </div>
          ) : null}

          {!isMobileViewport ? (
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
                        <Checkbox
                          size="sm"
                          checked={allPageSelected}
                          indeterminate={somePageSelected}
                          aria-label={labels.selectPage}
                          onChange={(event) =>
                            toggleDisplayed(event.target.checked)
                          }
                        />
                      </th>
                    ) : null}
                    {enabled.rowNumbers ? (
                      <th
                        scope="col"
                        className="agency-data-grid-head agency-data-grid-head-num"
                      >
                        <span className="agency-data-grid-head-label">
                          {labels.rowNumber}
                        </span>
                      </th>
                    ) : null}
                    {visibleColumns.map((column) => {
                      const sortedColumn = currentSort?.columnId === column.id;
                      const sortable =
                        enabled.sorting && column.sortable !== false;
                      return (
                        <th
                          key={column.id}
                          scope="col"
                          aria-sort={
                            sortedColumn
                              ? currentSort!.direction === "asc"
                                ? "ascending"
                                : "descending"
                              : "none"
                          }
                          className={cx(
                            "agency-data-grid-head",
                            sortedColumn && "is-sorted",
                            column.align === "right" && "text-right",
                            column.align === "center" && "text-center",
                            column.className,
                          )}
                          style={{
                            width: column.width,
                            minWidth: column.minWidth,
                          }}
                        >
                          {sortable ? (
                            <button
                              type="button"
                              className={cx(
                                "agency-data-grid-sort-btn",
                                sortedColumn && "is-sorted",
                              )}
                              onClick={() => toggleSort(column)}
                            >
                              <span>{column.label}</span>
                              <GridIcon
                                name={
                                  sortedColumn
                                    ? currentSort!.direction === "asc"
                                      ? "sortAsc"
                                      : "sortDesc"
                                    : "sort"
                                }
                                className={cx(
                                  "agency-data-grid-sort-icon",
                                  sortedColumn && "is-active",
                                )}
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
                        <span className="agency-sr-only">{labels.actions}</span>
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
                          className={cx(
                            "agency-data-grid-row",
                            onRowClick && "is-clickable",
                          )}
                          onClick={
                            onRowClick ? () => onRowClick(record.id) : undefined
                          }
                        >
                          {enabled.selection ? (
                            <td
                              className="agency-data-grid-cell agency-data-grid-cell-check"
                              onClick={(event) => event.stopPropagation()}
                            >
                              <Checkbox
                                size="sm"
                                checked={isSelected}
                                aria-label={labels.selectRow}
                                onChange={() => toggleSelection(record.id)}
                              />
                            </td>
                          ) : null}
                          {enabled.rowNumbers ? (
                            <td
                              className={cx(
                                "agency-data-grid-cell agency-data-grid-cell-num",
                                density === "compact" && "is-compact",
                              )}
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
                                className={cx(
                                  "agency-data-grid-cell",
                                  density === "compact" && "is-compact",
                                  column.align === "right" && "text-right",
                                  column.align === "center" && "text-center",
                                  column.className,
                                )}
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
                              {renderRowActions(record.id)}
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
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={clearAllFilters}
                            >
                              {labels.clearAllFilters}
                            </Button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          ) : null}

          {isMobileViewport ? (
            <div
              className="agency-data-grid-cards"
              aria-labelledby={caption ? `${gridId}-caption` : undefined}
            >
              {loading ? (
                Array.from(
                  {
                    length: enabled.pagination
                      ? viewportPageSize
                      : Math.min(viewportPageSize || initialPageSize, 5),
                  },
                  (_, index) => (
                    <div
                      key={`card-skeleton-${index}`}
                      className="agency-data-grid-card agency-data-grid-card--skeleton"
                      aria-hidden
                    >
                      <div className="agency-data-grid-card-skeleton-line agency-data-grid-card-skeleton-line--title" />
                      <div className="agency-data-grid-card-skeleton-line" />
                      <div className="agency-data-grid-card-skeleton-line" />
                    </div>
                  ),
                )
              ) : displayed.length ? (
                displayed.map((record, rowIndex) => {
                  const isSelected = selected.has(record.id);
                  const primaryIndex = primaryColumn
                    ? normalizedColumns.findIndex(
                        (candidate) => candidate.id === primaryColumn.id,
                      )
                    : -1;
                  const statusIndex = statusColumn
                    ? normalizedColumns.findIndex(
                        (candidate) => candidate.id === statusColumn.id,
                      )
                    : -1;
                  return (
                    <article
                      key={record.id}
                      className={cx(
                        "agency-data-grid-card",
                        onRowClick && "is-clickable",
                      )}
                      data-selected={isSelected || undefined}
                      onClick={
                        onRowClick ? () => onRowClick(record.id) : undefined
                      }
                    >
                      <header className="agency-data-grid-card-header">
                        <div className="agency-data-grid-card-heading">
                          {enabled.selection ? (
                            <div
                              className="agency-data-grid-card-check"
                              onClick={(event) => event.stopPropagation()}
                            >
                              <Checkbox
                                size="sm"
                                checked={isSelected}
                                aria-label={labels.selectRow}
                                onChange={() => toggleSelection(record.id)}
                              />
                            </div>
                          ) : null}
                          <div className="agency-data-grid-card-title-block">
                            {enabled.rowNumbers ? (
                              <span className="agency-data-grid-card-num">
                                {rowNumberAt(
                                  rowIndex,
                                  enabled.pagination,
                                  safePage,
                                  effectivePageSize,
                                )}
                              </span>
                            ) : null}
                            <div className="agency-data-grid-card-title">
                              {primaryIndex >= 0
                                ? record.cells[primaryIndex]
                                : null}
                            </div>
                          </div>
                        </div>
                        {statusIndex >= 0 ? (
                          <div className="agency-data-grid-card-status">
                            {record.cells[statusIndex]}
                          </div>
                        ) : null}
                      </header>
                      {detailColumns.length ? (
                        <dl className="agency-data-grid-card-fields">
                          {detailColumns.map((column) => {
                            const cellIndex = normalizedColumns.findIndex(
                              (candidate) => candidate.id === column.id,
                            );
                            return (
                              <div
                                key={column.id}
                                className="agency-data-grid-card-field"
                              >
                                <dt>{column.label}</dt>
                                <dd>{record.cells[cellIndex]}</dd>
                              </div>
                            );
                          })}
                        </dl>
                      ) : null}
                      {hasActions ? (
                        <footer
                          className="agency-data-grid-card-footer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {renderRowActions(record.id)}
                        </footer>
                      ) : null}
                    </article>
                  );
                })
              ) : (
                <div className="agency-data-grid-card-empty">
                  <div className="agency-data-grid-empty-state">
                    <span className="agency-data-grid-empty-icon">
                      <GridIcon name="empty" className="h-6 w-6" />
                    </span>
                    <p>{emptyMessage}</p>
                    {hasFilters ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={clearAllFilters}
                      >
                        {labels.clearAllFilters}
                      </Button>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {enabled.pagination ? (
            <div className="agency-data-grid-footer no-print">
              <div className="agency-data-grid-range-group">
                <p className="agency-data-grid-range">
                  {loading
                    ? labels.loading
                    : isFiltered && !serverMode && !legacyServerPage
                      ? gridLabel(labels, "rangeFiltered", {
                          from: rangeFrom,
                          to: rangeTo,
                          total: rangeTotal,
                          all: records.length,
                        })
                      : gridLabel(labels, "range", {
                          from: rangeFrom,
                          to: rangeTo,
                          total: rangeTotal,
                        })}
                </p>
                {!loading && totalPages > 1 ? (
                  <p className="agency-data-grid-page-label">
                    {gridLabel(labels, "page", {
                      page: safePage,
                      total: totalPages,
                    })}
                  </p>
                ) : null}
              </div>
              <div className="agency-data-grid-pagination">
                <div className="agency-data-grid-page-size">
                  <Select
                    size="sm"
                    label={labels.rowsPerPage}
                    value={String(effectivePageSize)}
                    disabled={loading}
                    options={pageSizeOptions.map((option) => ({
                      value: String(option),
                      label: String(option),
                    }))}
                    onValueChange={(next) => {
                      pushPage(1, Number(next));
                    }}
                  />
                </div>
                <div className="agency-data-grid-page-controls">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    iconOnly
                    className="agency-data-grid-page-btn"
                    disabled={!canGoPrevious || loading}
                    onClick={() => pushPage(1)}
                    aria-label={labels.firstPage}
                    leadingIcon={<GridIcon name="first" />}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    iconOnly
                    className="agency-data-grid-page-btn"
                    disabled={!canGoPrevious || loading}
                    onClick={() => pushPage(Math.max(1, safePage - 1))}
                    aria-label={labels.previousPage}
                    leadingIcon={<GridIcon name="prev" />}
                  />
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
                        <Button
                          key={entry}
                          type="button"
                          size="sm"
                          variant={entry === safePage ? "secondary" : "ghost"}
                          className={cx(
                            "agency-data-grid-page-number",
                            entry === safePage && "is-active",
                          )}
                          disabled={loading}
                          aria-current={entry === safePage ? "page" : undefined}
                          onClick={() => pushPage(entry)}
                        >
                          {entry}
                        </Button>
                      ),
                    )}
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    iconOnly
                    className="agency-data-grid-page-btn"
                    disabled={!canGoNext || loading}
                    onClick={() => pushPage(Math.min(totalPages, safePage + 1))}
                    aria-label={labels.nextPage}
                    leadingIcon={<GridIcon name="next" />}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    iconOnly
                    className="agency-data-grid-page-btn"
                    disabled={!canGoNext || loading}
                    onClick={() => pushPage(totalPages)}
                    aria-label={labels.lastPage}
                    leadingIcon={<GridIcon name="last" />}
                  />
                </div>
                {totalPages > 1 ? (
                  <form
                    className="agency-data-grid-page-jump"
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitPageJump();
                    }}
                  >
                    <Input
                      size="sm"
                      type="number"
                      min={1}
                      max={totalPages}
                      inputMode="numeric"
                      value={pageJump}
                      disabled={loading}
                      aria-label={labels.goToPage}
                      className="agency-data-grid-page-jump-input"
                      onChange={(event) => setPageJump(event.target.value)}
                      onBlur={submitPageJump}
                    />
                    <Button
                      type="submit"
                      variant="ghost"
                      size="sm"
                      className="agency-data-grid-page-jump-btn"
                      disabled={loading}
                    >
                      {labels.goToPageAction}
                    </Button>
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
