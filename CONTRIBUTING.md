# Contributing

## Branches and pull requests

**Cloud development is the primary flow:** work on a branch, open a PR into `main`, let CI validate, then merge. Packages publish from `main` via Actions (see [`docs/CLOUD-DEVELOPMENT.md`](docs/CLOUD-DEVELOPMENT.md)).

Use `cursor/`, `feat/`, `fix/`, `docs/`, or `chore/` branch prefixes. Keep pull requests focused and include screenshots for visual changes. Prefer not to push package releases from a laptop; fix the Actions `NODE_AUTH_TOKEN` secret instead.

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
