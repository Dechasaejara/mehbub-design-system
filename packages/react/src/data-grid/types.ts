import type { ComponentType, ReactNode } from "react";

export type DataGridColumn = {
  id: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  visible?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
  width?: string;
  minWidth?: string;
  filter?: "text" | "select";
  filterOptions?: string[];
};

export type DataGridFeatures = {
  search?: boolean;
  filters?: boolean;
  sorting?: boolean;
  pagination?: boolean;
  selection?: boolean;
  rowNumbers?: boolean;
  columnVisibility?: boolean;
  density?: boolean;
  export?: boolean;
  copy?: boolean;
  print?: boolean;
  refresh?: boolean;
  view?: boolean;
  edit?: boolean;
};

export type DataGridDensity = "comfortable" | "compact";

/** @deprecated Prefer `query` + `totalItems` + `onQueryChange`. */
export type DataGridServerPagination = {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type DataGridSort = {
  columnId: string;
  direction: "asc" | "desc";
} | null;

/** Server-first query contract. Parent owns state and fetches rows. */
export type DataGridQuery = {
  search: string;
  sort: DataGridSort;
  filters: Record<string, string>;
  page: number;
  pageSize: number;
};

export type DataGridProps = {
  columns: Array<string | DataGridColumn>;
  rows: ReactNode[][];
  empty: string;
  labels?: import("./labels.js").DataGridLabels;
  features?: DataGridFeatures;
  rowIds?: string[];
  selectedRowIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  searchValues?: string[];
  sortValues?: Array<Record<string, string | number | null | undefined>>;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  /**
   * Controlled server-first query. When set, DataGrid does not client
   * filter/sort/page — it renders `rows` and reports changes via `onQueryChange`.
   */
  query?: DataGridQuery;
  onQueryChange?: (next: DataGridQuery) => void;
  /** Total matching items for pagination UI in server (`query`) mode. */
  totalItems?: number;
  /** @deprecated Prefer `query` + `totalItems`. */
  serverPagination?: DataGridServerPagination;
  exportFilename?: string;
  toolbar?: ReactNode;
  bulkActions?: ReactNode;
  onRefresh?: () => void;
  loading?: boolean;
  resetFiltersNonce?: number;
  noResults?: string;
  caption?: string;
  onRowClick?: (id: string) => void;
  rowHref?: string;
  viewHref?: string;
  editHref?: string;
  onEditRow?: (id: string) => void;
  createAction?: import("react").ReactNode;
  /** @deprecated Prefer `onQueryChange` (page / pageSize). */
  onServerPageChange?: (page: number, pageSize: number) => void;
  linkComponent?:
    | "a"
    | ComponentType<{
        href: string;
        className?: string;
        children?: React.ReactNode;
        "aria-label"?: string;
        title?: string;
      }>;
};

export type SortState = DataGridSort;

export type Panel = "filters" | "columns" | "export" | "more" | null;

export const DEFAULT_FEATURES: Required<DataGridFeatures> = {
  search: true,
  filters: false,
  sorting: true,
  pagination: true,
  selection: false,
  rowNumbers: true,
  columnVisibility: false,
  density: false,
  export: true,
  copy: false,
  print: false,
  refresh: false,
  view: true,
  edit: true,
};

export const DEFAULT_QUERY: DataGridQuery = {
  search: "",
  sort: null,
  filters: {},
  page: 1,
  pageSize: 10,
};
