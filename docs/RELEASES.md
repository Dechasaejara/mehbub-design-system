# Release process

## Manual publish only

Packages are **never** auto-published on push/merge to `main`. Publish stable, tested versions on demand:

1. Land feature PRs with Changesets (`pnpm changeset`).
2. Merge to `main` after `ci.yml` is green.
3. When ready to publish: **Actions → Release packages → Run workflow** (`workflow_dispatch`).

`release.yml` then:

1. Runs `build`, `test`, `typecheck`, and `lint`
2. Validates `NODE_AUTH_TOKEN` is a `ghp_…` or `github_pat_…` PAT (fails clearly if missing/malformed)
3. Applies pending Changesets (`pnpm version-packages`) when `.changeset/*.md` exist
4. Re-runs build/test/typecheck after a version bump
5. Publishes `@dechasaejara/*` to GitHub Packages
6. Commits `chore: release packages` and pushes tags when versions changed

Author flow: [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

## Author flow (cloud agent or local Cursor)

1. Create a feature branch from `main`.
2. Make changes and tests.
3. Add a Changeset for every publishable package affected (`pnpm changeset`).
4. Push the branch and open a PR; `ci.yml` validates.
5. Merge to `main`.
6. **When ready:** Actions → **Release packages** → **Run workflow**.

## Commands

| Goal                                           | Command                                              |
| ---------------------------------------------- | ---------------------------------------------------- |
| **Default** — push the PR branch               | `git push -u origin HEAD` (after Changeset + commit) |
| **Publish from Actions (preferred)**           | Actions → Release packages → Run workflow            |
| **Publish from machine (on `main`, after CI)** | `pnpm release:publish`                               |
| **Validate + push branch (no publish)**        | `pnpm ship`                                          |
| **Dashboard/docs only**                        | merge to `main` (Deploy sites workflow)              |
| **Check registry**                             | `pnpm packages:status`                               |

```bash
pnpm changeset          # if you changed publishable packages
git add -A && git commit -m "feat: ..."
git push -u origin HEAD # open / update the PR
# after merge + green CI:
# Actions → Release packages → Run workflow
# or locally on main:
pnpm release:publish
```

`pnpm release:publish` runs: token shape check → `build` → `test` → `typecheck` → `version-packages` (if Changesets) → re-validate → `changeset publish` → `chore: release packages` commit → `git push` + tags. Requires `.env` `NODE_AUTH_TOKEN=ghp_…` (token only, no `KEY=` prefix).

## GitHub setup (required for Actions publish)

| Item                            | Purpose                                                                                                                                       |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Secret `NODE_AUTH_TOKEN`**    | Classic PAT (`ghp_…`) in **Settings → Secrets → Actions**. Scopes: `read:packages`, `write:packages`, `repo`. Paste **only** the token value. |
| **Pages → GitHub Actions**      | One-time setting so `docs.yml` can deploy the dashboard.                                                                                      |
| **Branch protection on `main`** | Recommended so local and cloud both use PRs.                                                                                                  |

## Client apps

Upgrade explicitly after a release; set `NODE_AUTH_TOKEN` and scoped `.npmrc` in CI.
