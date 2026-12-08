# Cloud development (primary flow)

Cloud agents and local Cursor share one GitHub source of truth. **Feature work lands via branches and PRs; packages publish only from `main` through Actions.**

## Why local publish worked but cloud did not

| Path                                          | What happens                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------- |
| Local → push `main` + `pnpm publish:packages` | Uses `.env` `NODE_AUTH_TOKEN` and publishes from your machine               |
| Cloud agent → feature branch                  | CI validates the PR; **does not publish** (by design)                       |
| Merge / push to `main`                        | `release.yml` should publish — **fails today if Actions secret is missing** |

`GITHUB_TOKEN` alone is not enough for this registry: Changesets hits `403 read_package` without a PAT that has `read:packages` + `write:packages`.

## Required one-time setup

1. Create a classic PAT with `read:packages`, `write:packages`, and `repo` (same token as local `.env`).
2. Add it as repository secret **`NODE_AUTH_TOKEN`**:  
   GitHub → **Settings → Secrets and variables → Actions → New repository secret**.
3. Confirm Pages source is **GitHub Actions** (dashboard deploy).
4. Prefer branch protection on `main` (require PR + CI) so local and cloud use the same path.

After the secret is set, open **Actions → Release packages → Run workflow** once to publish any pending Changesets (for example `.changeset/agency-intl.md`).

## Day-to-day (cloud or local)

1. Branch from `main` (`cursor/…`, `feat/…`, `fix/…`, …).
2. Implement + tests; add a Changeset when a publishable package changes (`pnpm changeset`).
3. Push the branch; open a PR into `main`.
4. Wait for `ci.yml` to pass; merge the PR.
5. On `main`, **Release packages** versions + publishes `@dechasaejara/*`, then **Deploy sites** refreshes the studio.

Do **not** rely on `pnpm publish:packages` for normal releases. That script is an emergency fallback when Actions cannot publish.

## Merged historical branches

These were already integrated via PRs `#1` / `#2` and can be deleted remotely when unused:

- `cursor/mehbub-platform-automation-7fbc`
- `integrate/automation-foundation`
- `codex/foundation-consumer-deploy`

## Related docs

- [`RELEASES.md`](./RELEASES.md) — release steps
- [`CI-CD.md`](./CI-CD.md) — workflow map
- [`PUBLISHING.md`](./PUBLISHING.md) — registry details
- [`AGENTS.md`](../AGENTS.md) — repo map for agents
