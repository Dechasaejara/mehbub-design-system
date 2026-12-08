# Cursor Cloud / agent workflow

This repo is the source of truth for Mehbub Design System. Use **GitHub** (`origin`) for push, pull, and CI — not a second remote.

**Primary flow is cloud (and local) branch → PR → `main`.** Package publish is **manual only** (`workflow_dispatch` or `pnpm release:publish`) — never automatic on merge. See [`docs/CLOUD-DEVELOPMENT.md`](docs/CLOUD-DEVELOPMENT.md).

## Environment

- Node 20+ (CI uses 22), pnpm 9+ (`corepack enable`)
- Install: `pnpm install`
- Dev studio: `pnpm run dev` → dashboard only (`apps/dashboard`)
- Before pushing a PR: `pnpm test && pnpm build` (matches `ci.yml`)

Secrets: never commit `.env` or tokens. Package publish on `main` requires the repository Actions secret **`NODE_AUTH_TOKEN`** (classic PAT with `read:packages`, `write:packages`, `repo`). `GITHUB_TOKEN` alone gets `403 read_package` on this registry.

## Layout (high signal)

| Path                                           | Role                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `packages/react/src/components/`               | Web primitives (one file per component)                           |
| `packages/react/src/layout/`                   | EGMS admin layout primitives (PageFrame, SectionPanel, …)         |
| `packages/react/styles.css`                    | Global component CSS (tokens + variants)                          |
| `apps/dashboard/`                              | Static studio (component docs, brands, golden pages)              |
| `apps/dashboard/lib/golden-component-pages.ts` | Slugs using golden detail pages                                   |
| `apps/dashboard/app/_components/golden/`       | Golden page shells                                                |
| `apps/dashboard/app/_components/studio/`       | Interactive studios (Button today)                                |
| `apps/dashboard/lib/component-examples/`       | Legacy example modules + `registry.ts`                            |
| `scripts/sync-dashboard-data.mjs`              | Regenerates `apps/dashboard/data/catalog.json` on dashboard build |
| `registry/components.json`                     | Component maturity registry                                       |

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

| What                      | How                                                                      |
| ------------------------- | ------------------------------------------------------------------------ |
| **Studio (GitHub Pages)** | Merge/push to `main` → `.github/workflows/docs.yml`                      |
| **npm `@dechasaejara/*`** | Changeset on PR → merge `main` → **Actions → Release packages** (manual) |
| **PR validation**         | `ci.yml` on every PR and `main` push                                     |

See `docs/CI-CD.md` and `docs/CLOUD-DEVELOPMENT.md`.

## Agent conventions

- Work on a feature branch; open/update a PR into `main` (do not push package releases from the agent laptop path)
- Include a Changeset whenever a publishable `@dechasaejara/*` package changes
- Minimal diffs; match existing patterns in adjacent files
- Token-driven styles; no hardcoded client brands in shared packages
- Do not amend published commits unless the user asks
- Commit with coherent messages; push the feature branch and keep the PR current
