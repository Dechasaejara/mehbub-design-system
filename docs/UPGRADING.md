# Upgrading

The only supported consumer upgrade path is the design-system CLI:

```bash
pnpm exec agency update
agency doctor
# optional safe cleanups:
agency doctor --fix
```

`agency update` loads `NODE_AUTH_TOKEN` from `.env`, installs each `@dechasaejara/*` package at its own `@latest`, removes stale pnpm patches, and ensures a single `@import "@dechasaejara/react/styles.css"` (plus `AppProviders` when missing) without overwriting user pages.

1. Review changelogs for packages you consume (optional).
2. Run `agency update` from the client app root.
3. Run `agency doctor` (and `--fix` if it reports fixable items).
4. Re-run the client test suite and visual checks for affected brands.
5. Deploy the client application from its own repository — this design-system repo does not deploy client apps.

Do not hand-edit `package.json` ranges, pnpm patch files, or per-feature CSS imports for design-system upgrades.
