export type AgencyMessages = {
  common: {
    loading: string;
    status: string;
    breadcrumb: string;
    closeDialog: string;
    removeTag: string;
    dismiss: string;
    save: string;
    cancel: string;
    confirm: string;
    clear: string;
    selectOption: string;
    searchOptions: string;
    noOptions: string;
  };
  grid: {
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
  admin: {
    errorTitle: string;
    errorRetry: string;
    sectionUnavailable: string;
    noLifecycleActions: string;
    noLinkedOptions: string;
    temporarySecretExpires: string;
  };
};

export type DeepPartialAgencyMessages = {
  common?: Partial<AgencyMessages["common"]>;
  grid?: Partial<AgencyMessages["grid"]>;
  admin?: Partial<AgencyMessages["admin"]>;
};

export type AgencyMessageKey =
  | `common.${keyof AgencyMessages["common"]}`
  | `grid.${keyof AgencyMessages["grid"]}`
  | `admin.${keyof AgencyMessages["admin"]}`;
