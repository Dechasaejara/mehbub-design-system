# @dechasaejara/react

## 0.7.1

### Patch Changes

- c00458a: Publish shipped `messages/*.json` locale catalogs and `amMessages` export on npm.

## 0.7.0

### Minor Changes

- Consolidate shell, data-grid, and admin-ui CSS into a single bundled `styles.css`. Remove separate CSS package exports; consumers should import only `@dechasaejara/react/styles.css`.
- 8a4db91: Ship component translation JSON catalogs (`messages/en.json`, `am.json`, per-component slices) and export `amMessages` for AgencyIntl.

## 0.6.0

### Minor Changes

- 1ff8fe0: Add AgencyIntlProvider with English defaults, DataGrid/admin-ui intl integration, and I18N docs for extensible locales.

## 0.5.0

### Minor Changes

- 4f458cf: Port egms-admin UI primitives: AdminPageHeader, PageListShell, DetailLayout, AdminStatusBadge, LoadingIndicator, and query error states with admin-ui.css.

## 0.4.0

### Minor Changes

- 2b38dba: Button glass/material variants and modular component package exports.
- a53b026: Add reusable `DataGrid` component ported from egms-admin with `data-grid.css` styles, configurable labels, and server pagination callbacks.
- 5454f8c: Port reusable egms-admin layout primitives: PageFrame, SectionPanel, FieldGroup, LayoutGrid, PageSection, FormErrors, SwitchField, Accordion, and typography helpers.

## 0.3.0

### Minor Changes

- f49f65d: Add Checkbox, RadioGroup, Switch, DropdownMenu, Dialog, ProgressIndicator, Tooltip, and Card section helpers. Button adds a `tertiary` variant.
- 870f536: Add EGMS-style `Sidebar`, `SidebarNavMenu`, and shell navigation utilities for studio layouts.

## 0.2.0

### Minor Changes

- 9b0a7cd: Platform automation: DTCG three-tier tokens, extendTheme, dual ESM/CJS exports, accessible React primitives with asChild, upgrade-aware CLI create/doctor, maturity registry, and packaging validation.

### Patch Changes

- b5baa76: Publish the corrected package entry points so installed consumers resolve the scoped theme package correctly.
- Updated dependencies [9b0a7cd]
  - @dechasaejara/themes@0.2.0
  - @dechasaejara/utils@0.2.0
