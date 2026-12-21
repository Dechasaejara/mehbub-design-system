# CI/CD operations

**Code:** push directly to `main` after local validation (`pnpm ship`).  
**Packages:** auto-publish on `main` when Changesets exist — see [`RELEASES.md`](./RELEASES.md) and [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

## Continuous integration (`ci.yml`)

Runs on pull requests (if any) and on pushes to `main`: format, lint, typecheck, tests, build, token/deps/semver checks, package validation, build report. Never publishes packages.

## Releases (`release.yml`)

Runs on **push to `main`** and on **workflow_dispatch**:

1. Skip bot/`chore: release packages` commits (loop protection)
2. No-op on automatic runs when no pending Changesets exist
3. build, test, typecheck, lint
4. Validate `NODE_AUTH_TOKEN` is `ghp_…` / `github_pat_…`
5. Apply Changesets, re-validate, publish `@dechasaejara/*`
6. Commit `chore: release packages` + tags when versions changed

Local equivalent: `pnpm release:publish`.

## Sites (`docs.yml`)

Deploys the dashboard studio to **GitHub Pages** on relevant `main` pushes, and after a successful Release packages run.

Enable Pages once: **Settings → Pages → Source: GitHub Actions**.
