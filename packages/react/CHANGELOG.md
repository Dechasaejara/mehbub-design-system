# @dechasaejara/react

## 0.15.0

### Minor Changes

- 9c4842a: Port EGMS detail-page and admin UI primitives into `@dechasaejara/react`, including token-driven detail CSS, framework-agnostic links, and drop-in exports for `egms-admin`.

## 0.14.0

### Minor Changes

- cc13da0: Add catalog primitives across actions, forms, navigation, overlays, feedback, data, and layout, and deepen the eleven design styles with per-style type, canvas, and surface treatments.
- 047c931: Expose eleven production design styles, keep `flat` as a legacy alias of `minimalist`, and add clay, editorial, dense, y2k, and aurora presets with shared component coverage.
- 46af1a9: Upgrade component quality with stronger focus, control contrast, optional field labels, danger buttons, and new Alert, EmptyState, Skeleton, Separator, Pagination, Slider, FileUpload, and Drawer primitives.
- 712dc97: Apply each design style across the full component set and add token-based hover, press, entrance, and overlay motion that respects reduced motion.
- 21f41ea: Drive every design style from configurable brand color and typography tokens, and reject hardcoded style colors or font-family strings.

### Patch Changes

- Updated dependencies [047c931]
- Updated dependencies [46af1a9]
- Updated dependencies [21f41ea]
  - @dechasaejara/themes@0.7.0

## 0.13.2

### Patch Changes

- ae5dd6b: Add EGMS domain icons (org, facility, stamp, license, uid, audit, ref, report) to shell NavIcon.

## 0.13.1

### Patch Changes

- c53c9cd: Select/Combobox: `searchText` on options is used for filtering only and is never rendered as a visible description line.

## 0.13.0

### Minor Changes

- 98a4b23: DataGrid mobile card-list mode and controlled density; ship KpiWidget, ThemeSwitcher, and ConfirmDialog; extend AdminEmptyState, AdminStatusBadge, and FormModal wide size; add EGMS warning semantic tokens through the themes pipeline. Darken EGMS light primary to `#1874BB` so white on-primary text meets WCAG AA. Auto-publish packages on merge to `main` when Changesets are pending.

### Patch Changes

- Updated dependencies [98a4b23]
  - @dechasaejara/themes@0.6.0

## 0.12.1

### Patch Changes

- Portal Select/Combobox menus into the nearest dialog or agency-root with fixed positioning so menus are not clipped under modal overflow or stacked form fields.

## 0.12.0

### Minor Changes

- d2a1e18: Add DatePicker and DateRangePicker: popover and inline calendars, multi-month grids, time selection, month and year views, and range presets. Styles use theme surface, border, and accent tokens.

## 0.11.0

### Minor Changes

- d91f713: Add client layout kit: responsive LayoutGrid/GridCol, WorkspacePage, and AppLayout (AppShell composition) for product apps.
- d91f713: DataGrid: server-first `query`/`onQueryChange` API and design-system toolbar controls (Input, Select, Button, Checkbox, Tag).

### Patch Changes

- Updated dependencies [d91f713]
  - @dechasaejara/themes@0.5.0

## 0.10.0

### Minor Changes

- 5820035: Mehbub Modals & Closes studio; Dialog closeOnEscape/scrollable/hideCloseButton; rename Volgh branding/API to Mehbub (MEHBUB_SIDEBAR_SECTIONS).

### Patch Changes

- Updated dependencies [5820035]
  - @dechasaejara/themes@0.4.1

## 0.9.0

### Minor Changes

- bb651d0: Mehbub modern admin shell: cohesive surfaces, shell chrome for all design styles, Sidebar/Topbar, and Elements studios (Form Select, Navs & Tabs, Breadcrumb).

### Patch Changes

- Updated dependencies [bb651d0]
  - @dechasaejara/themes@0.4.0

## 0.8.0

### Minor Changes

- 38ce97e: Add Phase 3 components with zero new runtime dependencies, token-driven UI, and `AgencyIntl` (English + Amharic) support:

  - `ToastProvider`, `Toaster`, `useToast` (5 tones, 6 positions, auto-dismiss with pause-on-hover, action button).
  - `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (`underline`/`pills`/`enclosed`, `sm`/`md`/`lg`, horizontal/vertical roving keyboard nav).
  - `FormModal` (modal form wrapper over `Dialog` with localized Save/Cancel, loading state, and error alert; also fixed `DialogContent` panel element from nested `<form>` to `<div>`).
  - `Select` & `Combobox` (accessible listbox + searchable combobox, variants/sizes, descriptions, clearable, full keyboard navigation).
  - `DateField` (styled date input with calendar icon, clear action, variants/sizes, validation states).

- 996026f: Add `TextArea` form primitive with `variant` (`default`, `filled`, `subtle`), `size` (`sm`, `md`, `lg`), `resize` (`vertical`, `none`, `both`), label/hint/error handling, `asChild`, and token-driven states.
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
- 2a4546b: Harden `Badge` with `variant` (`subtle`, `solid`, `outline`) and `size` (`sm`, `md`). Dot badges are now `role="img"` with an accessible name, and count badges expose their label without hiding the visible count. `asChild` now wraps the caller-provided element. Warning colors read optional `--agency-color-warning-subtle`, `--agency-color-warning-on-subtle`, and `--agency-color-warning-solid` tokens.
- a3a5839: Harden `Card` with `variant` (`default`, `outlined`, `elevated`, `filled`), `padding` (`none`, `sm`, `md`, `lg`), and `interactive` (hover and focus-within affordance). `CardTitle` accepts `as` for heading level (`h2`–`h6`, default `h3`). `CardFooter` accepts `align` (`start`, `end`, `between`). The default render is unchanged.
- b12ba89: Harden `Input` primitive with `variant` (`default`, `filled`, `subtle`), `size` (`sm`, `md`, `lg`), `data-*` state attributes, and full hover/focus/disabled/invalid token-driven styles.
- 0de3d2d: Complete Phase 2 visual and API hardening across `Tag`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `Dialog`, `Tooltip`, and `Accordion`:

  - `Tag`: `variant` (`subtle`/`solid`/`outline`), `size` (`sm`/`md`), `leading` slot, removable button (`onRemove` + localized `common.removeTag`).
  - `Checkbox`: SVG checkmark + `indeterminate` dash, `size` (`sm`/`md`/`lg`), `description`, invalid styling.
  - `Radio`/`RadioGroup`: `size` (`sm`/`md`/`lg`), `variant` (`default`/`card`), option `description`, group `hint`/`error`/`disabled`.
  - `Switch`: `size` (`sm`/`md`/`lg`), `description`, `labelPosition` (`end`/`start`), elevated thumb & smooth transition.
  - `Dialog`: `size` (`sm`/`md`/`lg`), `footer` slot, `asChild` trigger, backdrop blur & entry animation, localized `common.closeDialog`.
  - `Tooltip`: all 4 `side` positions (`top`/`bottom`/`left`/`right`), `tone` (`dark`/`light`), smooth opacity/transform reveal.
  - `Accordion`: `variant` (`card`/`bordered`/`flush`), per-item `disabled`, controlled `value`/`onValueChange`, hover & focus-visible states.

- 38ce97e: Enable first-class Tailwind CSS customization across all components (zero Tailwind dependency in `@dechasaejara/react`):

  - Wrap `styles.css` in `@layer agency.components` and presets in `@layer agency.presets` so Tailwind utilities (`@layer utilities`) and unlayered app CSS override component defaults cleanly without `!important`.
  - Add opt-in Tailwind v4 token bridge at `@dechasaejara/react/tailwind.css` (`bg-agency-primary`, `bg-agency-surface`, `text-agency-muted`, `border-agency-border`, `rounded-agency-md`, `shadow-agency-sm`, etc.).
  - Add typed `classNames` slot prop to compound components (`Input`, `TextArea`, `Select`/`Combobox`, `DateField`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `DialogContent`, `FormModal`, `Tabs`, `Accordion`, `ToastProvider`/`Toaster`).

### Patch Changes

- Updated dependencies [eb3a17b]
- Updated dependencies [03a806d]
  - @dechasaejara/themes@0.3.0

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
