# CI/CD operations

## Pull requests (`ci.yml`)

Installs with a frozen lockfile, then runs format check, lint, typecheck, tests, builds, token validation, dependency boundary checks, stale-reference checks, SemVer surface checks, package validation, docs build, and uploads a build report. Never publishes packages.

## Releases (`release.yml`)

On every `main` push:

1. Runs build, test, typecheck, and lint.
2. Applies pending Changesets (`pnpm version-packages`) when `.changeset/*.md` files exist.
3. Publishes `@dechasaejara/*` to GitHub Packages with `NODE_AUTH_TOKEN` (or `GITHUB_TOKEN`).
4. Commits `chore: release packages` when versions changed and pushes tags.

Requires the `NODE_AUTH_TOKEN` repository secret with `write:packages` (and `read:packages`) for publish.

## Sites (`docs.yml`)

Builds the dashboard studio and Storybook, merges them into one static site, and deploys to **GitHub Pages** on every relevant `main` push (no repo variables or extra environments).

| Path | Content |
| --- | --- |
| `/` | Dashboard (`apps/dashboard` export) |
| `/storybook/` | Component documentation (Storybook) |

Also runs after a successful **Release packages** workflow so package bumps redeploy the studio with updated catalog versions.

Enable Pages once: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Trigger manually with **Actions → Deploy sites → Run workflow** if needed.