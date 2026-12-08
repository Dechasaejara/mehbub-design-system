# CI/CD operations

**Code:** push directly to `main` after local validation (`pnpm ship`).  
**Packages:** manual only — see [`RELEASES.md`](./RELEASES.md) and [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

## Continuous integration (`ci.yml`)

Runs on pull requests (if any) and on pushes to `main`: format, lint, typecheck, tests, build, token/deps/semver checks, package validation, build report. Never publishes packages.

## Releases (`release.yml`) — manual only

**Does not run on push to `main`.** Trigger with **Actions → Release packages → Run workflow**:

1. build, test, typecheck, lint
2. Validate `NODE_AUTH_TOKEN` is `ghp_…` / `github_pat_…`
3. Apply Changesets, re-validate, publish `@dechasaejara/*`
4. Commit `chore: release packages` + tags when versions changed

Local equivalent: `pnpm release:publish`.

## Sites (`docs.yml`)

Deploys the dashboard studio to **GitHub Pages** on relevant `main` pushes, and after a successful Release packages run.

Enable Pages once: **Settings → Pages → Source: GitHub Actions**.
