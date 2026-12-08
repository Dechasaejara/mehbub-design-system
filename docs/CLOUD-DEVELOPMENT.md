# Cloud development (primary flow)

Cloud agents and local Cursor share one GitHub source of truth. **Feature work lands via branches and PRs. Package publish is manual and on-demand — never automatic on merge to `main`.**

## Publish model

| Path                         | What happens                                                             |
| ---------------------------- | ------------------------------------------------------------------------ |
| Cloud/local → feature branch | CI validates the PR; **does not publish**                                |
| Merge to `main`              | `ci.yml` + `docs.yml` run; **no package publish**                        |
| Manual release               | **Actions → Release packages → Run workflow**, or `pnpm release:publish` |

`GITHUB_TOKEN` alone is not enough for this registry: Changesets needs a PAT with `read:packages` + `write:packages`.

## Required one-time setup

1. Create a classic PAT (`ghp_…`) with `read:packages`, `write:packages`, and `repo` (same token as local `.env`).
2. Add it as repository secret **`NODE_AUTH_TOKEN`**:  
   GitHub → **Settings → Secrets and variables → Actions → New repository secret**.  
   Paste **only** the token (not `NODE_AUTH_TOKEN=ghp_…`).
3. Confirm Pages source is **GitHub Actions** (dashboard deploy).
4. Prefer branch protection on `main` (require PR + CI).

## Day-to-day (cloud or local)

1. Branch from `main` (`cursor/…`, `feat/…`, `fix/…`, …).
2. Implement + tests; add a Changeset when a publishable package changes (`pnpm changeset`).
3. Push the branch; open a PR into `main`.
4. Wait for `ci.yml` to pass; merge the PR.
5. When the release is ready: **Actions → Release packages → Run workflow** (or `pnpm release:publish` on `main`).

## Related docs

- [`RELEASES.md`](./RELEASES.md) — release steps
- [`CI-CD.md`](./CI-CD.md) — workflow map
- [`PUBLISHING.md`](./PUBLISHING.md) — registry details
- [`AGENTS.md`](../AGENTS.md) — repo map for agents
