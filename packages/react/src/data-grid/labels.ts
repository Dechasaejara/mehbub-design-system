export type DataGridLabels = {
  loading: string;
  search: string;
  clearSearch: string;
  filters: string;
  columns: string;
  toggleColumns: string;
  comfortable: string;
  compact: string;
  export: string;
  exportExcel: string;
  exportPdf: string;
  exportedExcel: string;
  exportedPdf: string;
  exportFailed: string;
  copy: string;
  copied: string;
  copyFailed: string;
  print: string;
  refresh: string;
  resetFilters: string;
  allValues: string;
  filterPlaceholder: string;
  clearAllFilters: string;
  moreActions: string;
  noResults: string;
  recordCount: string;
  filteredCount: string;
  selected: string;
  clearSelection: string;
  selectPage: string;
  selectRow: string;
  rowNumber: string;
  view: string;
  edit: string;
  actions: string;
  range: string;
  rangeFiltered: string;
  rowsPerPage: string;
  firstPage: string;
  previousPage: string;
  nextPage: string;
  lastPage: string;
  page: string;
  goToPage: string;
  goToPageAction: string;
};

export const DEFAULT_LABELS: DataGridLabels = {
  loading: "Loading…",
  search: "Search all records",
  clearSearch: "Clear search",
  filters: "Filters",
  columns: "Columns",
  toggleColumns: "Show or hide columns",
  comfortable: "Comfortable",
  compact: "Compact",
  export: "Export",
  exportExcel: "Export Excel",
  exportPdf: "Export PDF",
  exportedExcel: "Excel file downloaded",
  exportedPdf: "Print dialog opened. Choose Save as PDF.",
  exportFailed: "Allow pop-ups to export PDF.",
  copy: "Copy",
  copied: "Copied to clipboard",
  copyFailed: "Unable to copy",
  print: "Print",
  refresh: "Refresh",
  resetFilters: "Reset filters",
  allValues: "All values",
  filterPlaceholder: "Filter…",
  clearAllFilters: "Clear all",
  moreActions: "More actions",
  noResults: "No records match your filters",
  recordCount: "{count} records",
  filteredCount: "{count} of {total} records",
  selected: "{count} selected",
  clearSelection: "Clear selection",
  selectPage: "Select this page",
  selectRow: "Select row",
  rowNumber: "No.",
  view: "View details",
  edit: "Edit",
  actions: "Actions",
  range: "Showing {from}–{to} of {total}",
  rangeFiltered: "Showing {from}–{to} of {total} ({all} total records)",
  rowsPerPage: "Rows per page",
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
  page: "Page {page} of {total}",
  goToPage: "Go to page",
  goToPageAction: "Go",
};

const TEMPLATE_MAP: Record<string, keyof DataGridLabels | "loading"> = {
  "common.loading": "loading",
  "grid.noResults": "noResults",
  "grid.search": "search",
  "grid.clearSearch": "clearSearch",
  "grid.filters": "filters",
  "grid.columns": "columns",
  "grid.toggleColumns": "toggleColumns",
  "grid.compact": "compact",
  "grid.comfortable": "comfortable",
  "grid.export": "export",
  "grid.exportExcel": "exportExcel",
  "grid.exportPdf": "exportPdf",
  "grid.exportedExcel": "exportedExcel",
  "grid.exportedPdf": "exportedPdf",
  "grid.exportFailed": "exportFailed",
  "grid.copy": "copy",
  "grid.copied": "copied",
  "grid.copyFailed": "copyFailed",
  "grid.print": "print",
  "grid.refresh": "refresh",
  "grid.resetFilters": "resetFilters",
  "grid.allValues": "allValues",
  "grid.filterPlaceholder": "filterPlaceholder",
  "grid.clearAllFilters": "clearAllFilters",
  "grid.moreActions": "moreActions",
  "grid.recordCount": "recordCount",
  "grid.filteredCount": "filteredCount",
  "grid.selected": "selected",
  "grid.clearSelection": "clearSelection",
  "grid.selectPage": "selectPage",
  "grid.selectRow": "selectRow",
  "grid.rowNumber": "rowNumber",
  "grid.view": "view",
  "grid.edit": "edit",
  "grid.actions": "actions",
  "grid.range": "range",
  "grid.rangeFiltered": "rangeFiltered",
  "grid.rowsPerPage": "rowsPerPage",
  "grid.firstPage": "firstPage",
  "grid.previousPage": "previousPage",
  "grid.nextPage": "nextPage",
  "grid.lastPage": "lastPage",
  "grid.page": "page",
  "grid.goToPage": "goToPage",
  "grid.goToPageAction": "goToPageAction",
};

export function formatLabel(
  key: string,
  vars?: Record<string, string | number>,
): string {
  const field = TEMPLATE_MAP[key];
  const template = field ? DEFAULT_LABELS[field] : key;
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template,
  );
}
