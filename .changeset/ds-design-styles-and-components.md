---
"@dechasaejara/react": minor
"@dechasaejara/themes": minor
---

- Add a `designStyle` axis to `AgencyProvider` (`modern` default, `minimalist`, `flat`, `glassmorphism`). Non-modern styles own geometry; brand colors and fonts are never changed by a style.
- Add opt-in style presets: `@dechasaejara/react/styles/presets/{flat,minimalist,glassmorphism}.css`.
- Add `DesignStyle` and `themeToCssVariables(theme, mode, { designStyle })` in `@dechasaejara/themes`.
- Add Button `outline` variant. Default loading text now comes from `AgencyIntl` (`common.loading`).
- Add `Breadcrumb` (navigation, localized accessible name) and `BentoGrid` / `BentoItem` layouts.
- Remove stale `data-grid.css` and `admin-ui.css` entries from the package manifest.
