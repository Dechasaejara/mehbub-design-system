# @dechasaejara/themes

## 0.7.0

### Minor Changes

- 047c931: Expose eleven production design styles, keep `flat` as a legacy alias of `minimalist`, and add clay, editorial, dense, y2k, and aurora presets with shared component coverage.
- 46af1a9: Expand the semantic token layer with WCAG-safe muted text, control borders, focus, status, spacing, motion, and control-size tokens for light and dark themes.
- 21f41ea: Drive every design style from configurable brand color and typography tokens, and reject hardcoded style colors or font-family strings.

### Patch Changes

- Updated dependencies [46af1a9]
  - @dechasaejara/tokens@0.4.0

## 0.6.0

### Minor Changes

- 98a4b23: DataGrid mobile card-list mode and controlled density; ship KpiWidget, ThemeSwitcher, and ConfirmDialog; extend AdminEmptyState, AdminStatusBadge, and FormModal wide size; add EGMS warning semantic tokens through the themes pipeline. Darken EGMS light primary to `#1874BB` so white on-primary text meets WCAG AA. Auto-publish packages on merge to `main` when Changesets are pending.

## 0.5.0

### Minor Changes

- d91f713: EGMS seal palette with accent/secondary tokens; themes expose accent and secondary CSS variables for brand highlights.

## 0.4.1

### Patch Changes

- 5820035: Mehbub Modals & Closes studio; Dialog closeOnEscape/scrollable/hideCloseButton; rename Volgh branding/API to Mehbub (MEHBUB_SIDEBAR_SECTIONS).
- Updated dependencies [5820035]
  - @dechasaejara/tokens@0.3.1

## 0.4.0

### Minor Changes

- bb651d0: Mehbub modern admin shell: cohesive surfaces, shell chrome for all design styles, Sidebar/Topbar, and Elements studios (Form Select, Navs & Tabs, Breadcrumb).

### Patch Changes

- Updated dependencies [bb651d0]
  - @dechasaejara/tokens@0.3.0

## 0.3.0

### Minor Changes

- eb3a17b: - Add chart primitives `BarChart` (vertical and horizontal), `DonutChart`, and `Sparkline`. They use theme tokens and expose `role="img"` with an accessible label.
  - Add `neumorphism` and `neobrutalism` and `bento` design style presets. Every style preset now has explicit light and dark rules for cards, buttons, inputs, tabs, and badges.
  - Fix `Inline` / `Stack` named gaps (`xs`, `sm`, `md`, `lg`, `xl`). Previously `gap="sm"` resolved to an invalid CSS value and collapsed to zero.
  - Restyle the studio sidebar: independent scroll with a sticky rail, deeper navy surface, and clearer active and hover states.
  - Card headers stack title over description. Outlined cards use the surface color so they separate from the page canvas.
  - Button: disabled buttons now read as clearly disabled, and loading buttons keep their label next to the spinner.
  - Dark palette: the `dark` mode defaults move to a deeper canvas (`#090D16`), a higher-contrast surface (`#111827`), and brighter semantic accents.
- 03a806d: - Add a `designStyle` axis to `AgencyProvider` (`modern` default, `minimalist`, `flat`, `glassmorphism`). Non-modern styles own geometry; brand colors and fonts are never changed by a style.
  - Add opt-in style presets: `@dechasaejara/react/styles/presets/{flat,minimalist,glassmorphism}.css`.
  - Add `DesignStyle` and `themeToCssVariables(theme, mode, { designStyle })` in `@dechasaejara/themes`.
  - Add Button `outline` variant. Default loading text now comes from `AgencyIntl` (`common.loading`).
  - Add `Breadcrumb` (navigation, localized accessible name) and `BentoGrid` / `BentoItem` layouts.
  - Remove stale `data-grid.css` and `admin-ui.css` entries from the package manifest.

## 0.2.0

### Minor Changes

- 9b0a7cd: Platform automation: DTCG three-tier tokens, extendTheme, dual ESM/CJS exports, accessible React primitives with asChild, upgrade-aware CLI create/doctor, maturity registry, and packaging validation.

### Patch Changes

- Updated dependencies [9b0a7cd]
  - @dechasaejara/tokens@0.2.0
