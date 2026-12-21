# Cursor Cloud / agent workflow

This repo is the source of truth for Mehbub Design System. Use **GitHub** (`origin`) for push, pull, and CI — not a second remote.

**Primary flow is direct-to-`main`:** commit, validate (`pnpm ship` / test+build), push `origin/main` — no PR management. Package publish runs automatically on push/merge to `main` when pending Changesets exist; `workflow_dispatch` and `pnpm release:publish` remain available. See [`docs/CLOUD-DEVELOPMENT.md`](docs/CLOUD-DEVELOPMENT.md).

## Environment

- Node 20+ (CI uses 22), pnpm 9+ (`corepack enable`)
- Install: `pnpm install`
- Dev studio: `pnpm run dev` → dashboard only (`apps/dashboard`)
- Before pushing `main`: `pnpm test && pnpm build` (or `pnpm ship`)

Secrets: never commit `.env` or tokens. Package publish requires Actions secret **`NODE_AUTH_TOKEN`** as raw `ghp_…` (`read:packages`, `write:packages`, `repo`).

## Layout (high signal)

| Path                                           | Role                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------ |
| `packages/react/src/components/`               | Web primitives (one file per component)                            |
| `packages/react/src/layout/`                   | EGMS admin layout primitives (PageFrame, SectionPanel, …)          |
| `packages/react/styles.css`                    | Single bundled stylesheet (components, shell, data-grid, admin-ui) |
| `apps/dashboard/`                              | Static studio (component docs, brands, golden pages)               |
| `apps/dashboard/lib/golden-component-pages.ts` | Slugs using golden detail pages                                    |
| `apps/dashboard/app/_components/golden/`       | Golden page shells                                                 |
| `apps/dashboard/app/_components/studio/`       | Interactive studios (Button today)                                 |
| `apps/dashboard/lib/component-examples/`       | Legacy example modules + `registry.ts`                             |
| `scripts/sync-dashboard-data.mjs`              | Regenerates `apps/dashboard/data/catalog.json` on dashboard build  |
| `registry/components.json`                     | Component maturity registry                                        |

## Golden component pattern

Mature components use **`/components/[slug]/`** as the studio (not a separate playground).

1. Add slug to `GOLDEN_COMPONENT_SLUGS` in `golden-component-pages.ts`
2. Create `*GoldenView` (wraps `DocsPage` + studio)
3. Branch in `apps/dashboard/app/components/[slug]/page.tsx`
4. Optional: redirect `components/[slug]/studio` → detail page

**Reference:** Button — `ButtonGoldenView`, `ButtonStudio`, `ButtonStudioReference`.

## Dashboard-only docs

- Removed `examples/next-app` and `/playground` — previews live in the dashboard
- Component checklist in `CONTRIBUTING.md` (examples module + golden studio when matured)

## Publish paths

| What                      | How                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| **Studio (GitHub Pages)** | Push to `main` → `.github/workflows/docs.yml`                                             |
| **npm `@dechasaejara/*`** | Changeset → push/merge `main` → **Release packages** auto-runs (also `workflow_dispatch`) |
| **CI validation**         | `ci.yml` on `main` push (and any PRs if opened)                                           |

See `docs/CI-CD.md` and `docs/CLOUD-DEVELOPMENT.md`.

## Agent conventions

- Commit on `main` (or a short-lived branch) and **push directly to `main`** after tests; do not open PRs for normal work
- Include a Changeset whenever a publishable `@dechasaejara/*` package changes so merge/push to `main` can auto-publish; `workflow_dispatch` / `pnpm release:publish` remain fallbacks
- Minimal diffs; match existing patterns in adjacent files
- Token-driven styles; no hardcoded client brands in shared packages
- Do not amend published commits unless the user asks
- Commit with coherent messages; `pnpm ship` or `git push origin main` when ready
