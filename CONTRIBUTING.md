# Contributing

## Branches and pull requests

Use `feat/`, `fix/`, `docs/`, or `chore/` branch prefixes. Keep pull requests focused and include screenshots for visual changes.

## Component checklist

- Semantic HTML on web and accessible labels/states.
- No hardcoded client brand values in shared components.
- User-visible chrome strings use `AgencyIntl` (`useAgencyIntl` / `enMessages`); see [docs/I18N.md](docs/I18N.md). Domain copy stays in the app.
- Token-driven colors, typography, spacing, and radii.
- Typed props and documented variants.
- Keyboard/focus behavior on web.
- Native behavior implemented using React Native primitives.
- Tests for meaningful behavior.
- Dashboard example module in `apps/dashboard/lib/component-examples/modules/` and registry entry in `registry.ts` for web components (until the component graduates to a **golden** studio page).
- Mature components: golden page per `AGENTS.md` (`Button` is the template).
- Changeset for publishable package changes.

## Changesets

Run `pnpm changeset` and select the affected packages. Use patch for fixes, minor for backward-compatible features, and major for breaking API changes.
