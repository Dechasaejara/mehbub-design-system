# Package development

## Conventions

- Name every publishable package under the configured scope (`@dechasaejara/*`).
- Dual ESM/CJS via `tsconfig.esm.json` + `tsconfig.cjs.json` (CLI is ESM-only).
- `exports` must include `types` / `import` / `require` (or ESM-only for the CLI).
- `"sideEffects": false` for pure JS; `@dechasaejara/react` uses `"sideEffects": ["**/*.css"]`.
- Internal deps use `workspace:*`. React/RN are peer dependencies.

## New component

```bash
pnpm create-component --name=Widget
```

Registers as `alpha` in `registry/components.json` and should export only from `@dechasaejara/react/experimental` until promoted.

## New brand

```bash
pnpm create-client --name=client-gamma
# edit packages/brand-client-gamma DTCG overrides
pnpm tokens:build
```

## Checks before PR

```bash
pnpm format:check
pnpm lint && pnpm typecheck && pnpm test
pnpm tokens:validate && pnpm check:deps && pnpm check:stale && pnpm check:semver
pnpm validate:packages
pnpm changeset
```
