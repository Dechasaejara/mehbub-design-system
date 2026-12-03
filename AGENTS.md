# Cursor Cloud / agent workflow

This repo is the source of truth for Mehbub Design System. Use **GitHub** (`origin`) for push, pull, and CI — not a second remote.

## Environment

- Node 20+ (CI uses 22), pnpm 9+ (`corepack enable`)
- Install: `pnpm install`
- Dev studio: `pnpm run dev` → dashboard only (`apps/dashboard`)
- Before pushing: `pnpm test && pnpm build` (matches `ci.yml`)

Secrets: never commit `.env` or tokens. CI uses `NODE_AUTH_TOKEN` / `GITHUB_TOKEN` for GitHub Packages publish.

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

| What                      | How                                                            |
| ------------------------- | -------------------------------------------------------------- |
| **Studio (GitHub Pages)** | Push to `main` → `.github/workflows/docs.yml`                  |
| **npm `@dechasaejara/*`** | Add Changeset (`pnpm changeset`) → push `main` → `release.yml` |
| **PR validation**         | `ci.yml` on every PR and `main` push                           |

See `docs/CI-CD.md` for workflow detail.

## Agent conventions

- Minimal diffs; match existing patterns in adjacent files
- Token-driven styles; no hardcoded client brands in shared packages
- Do not amend published commits unless the user asks
- Commit only when the user asks to save/push; include coherent messages
