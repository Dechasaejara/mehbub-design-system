# @dechasaejara/cli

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
