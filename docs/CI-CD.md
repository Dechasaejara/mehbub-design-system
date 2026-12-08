# CI/CD operations

Cloud agents and local developers share this pipeline: **PR → merge to GitHub `main` → Actions on GitHub-hosted runners**. See [`AGENTS.md`](../AGENTS.md) and [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

## Pull requests (`ci.yml`)

Installs with a frozen lockfile, then runs format check, lint, typecheck, tests, builds, token validation, dependency boundary checks, stale-reference checks, SemVer surface checks, package validation, docs build, and uploads a build report. Never publishes packages.

## Releases (`release.yml`) — manual only

**Does not run on push to `main`.** Trigger with **Actions → Release packages → Run workflow** (`workflow_dispatch`):

1. Runs build, test, typecheck, and lint.
2. Validates repository secret **`NODE_AUTH_TOKEN`** is a `ghp_…` / `github_pat_…` PAT.
3. Applies pending Changesets (`pnpm version-packages`) when `.changeset/*.md` files exist.
4. Re-validates after a version bump, then publishes `@dechasaejara/*` to GitHub Packages.
5. Commits `chore: release packages` when versions changed and pushes tags.

Local equivalent: `pnpm release:publish` (see [`RELEASES.md`](./RELEASES.md)).

## Sites (`docs.yml`)

Builds the dashboard studio and deploys it to **GitHub Pages** on every relevant `main` push (no repo variables or extra environments).

| Path | Content                                                                |
| ---- | ---------------------------------------------------------------------- |
| `/`  | Dashboard studio (`apps/dashboard` export) — component docs and brands |

Also runs after a successful **Release packages** workflow so package bumps redeploy the studio with updated catalog versions.

Enable Pages once: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Trigger manually with **Actions → Deploy sites → Run workflow** if needed.
