# Contributing

## Direct-to-main

Work lands on **`main`** after local validation — no PR review/merge step for normal cloud or local development (see [`docs/CLOUD-DEVELOPMENT.md`](docs/CLOUD-DEVELOPMENT.md)).

```bash
pnpm changeset   # when publishable packages change
git add -A && git commit -m "feat: ..."
pnpm ship        # build/test/typecheck + push origin/main
```

Package publish is separate and manual: **Actions → Release packages** or `pnpm release:publish`.

Optional short-lived branches are fine; `pnpm ship` fast-forwards (or merges) them into `main` and pushes.

## Component checklist

- Semantic HTML on web and accessible labels/states.
- No hardcoded client brand values in shared components.
- User-visible chrome strings use `AgencyIntl` (`useAgencyIntl` / `enMessages`); edit `packages/react/src/intl/messages/locales/*.json` and matching `packages/react/messages/components/*.json` for shipped components. See [docs/I18N.md](docs/I18N.md). Domain copy stays in the app.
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
