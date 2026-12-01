# Upgrading

1. Review Changesets / changelog for `@dechasaejara/*` packages you consume.
2. Bump pinned versions in the client app deliberately (avoid broad floating ranges in production).
3. Run the CLI doctor from the client app:

```bash
pnpm exec agency doctor
# or JSON for CI:
pnpm exec agency doctor --json
```

4. Replace deprecated CSS variables and tokens reported by doctor (see `deprecations.json` from `@dechasaejara/tokens`).
5. Prefer semantic variables (`--agency-color-bg-surface`) over deprecated aliases (`--agency-color-surface`).
6. Re-run the client test suite and visual checks for affected brands.
7. Deploy the client application from its own repository — this design-system repo does not deploy client apps.
