# @dechasaejara/cli

## 0.4.0

### Minor Changes

- 38ce97e: Add `agency handover` command for self-maintainable client handovers:

  - Vendors all installed `@dechasaejara/*` packages (including transitive scoped deps) as local `.tgz` tarballs and rewrites `package.json` + `pnpm.overrides` to `file:` references.
  - Copies an MIT-licensed source snapshot of each vendored package into `vendor/design-system/source/` (opt-out via `--no-source`).
  - Removes private GitHub Packages registry/token lines from `.npmrc`.
  - Generates a self-contained `HANDOVER.md`.
  - Updates `agency components` catalog with the new Phase 2/3 components.

## 0.3.0

### Minor Changes

- Add `agency update` as the consumer upgrade path: per-package `@latest` installs with NODE_AUTH_TOKEN env injection, stale pnpm patch cleanup, safe CSS/AppProviders wiring, and `agency doctor --fix` for token/patch/version diagnostics.

## 0.2.1

### Patch Changes

- 7b06c03: Improve `agency init` consumer bootstrap: registry/env setup, upgrade installs, safe Next.js layout fallback, optional CLI devDependency, and post-init doctor summary.

## 0.2.0

### Minor Changes

- 9b0a7cd: Platform automation: DTCG three-tier tokens, extendTheme, dual ESM/CJS exports, accessible React primitives with asChild, upgrade-aware CLI create/doctor, maturity registry, and packaging validation.

### Patch Changes

- 637cff4: Expand the CLI with dependency detection, registry authentication from local environment files, safe dry runs, automatic Next.js provider wiring, diagnostics, component discovery, and brand package scaffolding.
