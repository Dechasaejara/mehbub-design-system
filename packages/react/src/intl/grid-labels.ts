import { useMemo } from "react";
import type { DataGridLabels } from "../data-grid/labels.js";
import { useAgencyIntl } from "./AgencyIntlProvider.js";

/** @deprecated Prefer AgencyIntlProvider; `labels` prop overrides intl for one release. */
export function useDataGridLabels(
  labelsProp?: Partial<DataGridLabels>,
): DataGridLabels {
  const { t } = useAgencyIntl();
  return useMemo(
    () => ({
      loading: t("common.loading"),
      search: t("grid.search"),
      clearSearch: t("grid.clearSearch"),
      filters: t("grid.filters"),
      columns: t("grid.columns"),
      toggleColumns: t("grid.toggleColumns"),
      comfortable: t("grid.comfortable"),
      compact: t("grid.compact"),
      export: t("grid.export"),
      exportExcel: t("grid.exportExcel"),
      exportPdf: t("grid.exportPdf"),
      exportedExcel: t("grid.exportedExcel"),
      exportedPdf: t("grid.exportedPdf"),
      exportFailed: t("grid.exportFailed"),
      copy: t("grid.copy"),
      copied: t("grid.copied"),
      copyFailed: t("grid.copyFailed"),
      print: t("grid.print"),
      refresh: t("grid.refresh"),
      resetFilters: t("grid.resetFilters"),
      allValues: t("grid.allValues"),
      filterPlaceholder: t("grid.filterPlaceholder"),
      clearAllFilters: t("grid.clearAllFilters"),
      moreActions: t("grid.moreActions"),
      noResults: t("grid.noResults"),
      recordCount: t("grid.recordCount"),
      filteredCount: t("grid.filteredCount"),
      selected: t("grid.selected"),
      clearSelection: t("grid.clearSelection"),
      selectPage: t("grid.selectPage"),
      selectRow: t("grid.selectRow"),
      rowNumber: t("grid.rowNumber"),
      view: t("grid.view"),
      edit: t("grid.edit"),
      actions: t("grid.actions"),
      range: t("grid.range"),
      rangeFiltered: t("grid.rangeFiltered"),
      rowsPerPage: t("grid.rowsPerPage"),
      firstPage: t("grid.firstPage"),
      previousPage: t("grid.previousPage"),
      nextPage: t("grid.nextPage"),
      lastPage: t("grid.lastPage"),
      page: t("grid.page"),
      goToPage: t("grid.goToPage"),
      goToPageAction: t("grid.goToPageAction"),
      ...labelsProp,
    }),
    [t, labelsProp],
  );
}

export function gridLabel(
  labels: DataGridLabels,
  key: keyof DataGridLabels,
  vars?: Record<string, string | number>,
): string {
  const template = labels[key];
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template,
  );
}
