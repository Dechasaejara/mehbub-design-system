# Release process

## Cloud-first: merge to `main` publishes

**Normal path:** branch → PR (with Changeset) → merge to `main` → **Release packages** workflow versions + publishes.

Every push to `main` (except the bot commit `chore: release packages`) and manual **workflow_dispatch** runs **Release packages**:

1. CI gates: `build`, `test`, `typecheck`, `lint`
2. If pending Changesets exist → `pnpm version-packages` (bumps versions on `main`)
3. `pnpm release` → publishes any `@dechasaejara/*` versions not yet on GitHub Packages
4. Commits changelogs / version bumps back to `main` when Changesets were applied
5. Pushes package tags

There is **no separate “chore: release packages” PR** to merge. Full agent/local flow: [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

## Author flow (cloud agent or local Cursor)

1. Create a feature branch from `main`.
2. Make changes and tests.
3. Add a Changeset for every publishable package affected (`pnpm changeset`).
4. Push the branch and open a PR; `ci.yml` validates.
5. Merge to `main` → release workflow versions (if needed) and publishes.

Do not push feature work straight to `main` unless you intentionally bypass review.

## Commands

| Goal                                                                                       | Command                                              |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| **Default** — push the PR branch; merge later for Actions publish                          | `git push -u origin HEAD` (after Changeset + commit) |
| **On `main` only** — let GitHub Actions version + publish (needs secret `NODE_AUTH_TOKEN`) | `pnpm ship`                                          |
| **Emergency only** — publish from your machine when Actions cannot (uses `.env` token)     | `pnpm publish:packages`                              |
| **Dashboard/docs only** — no package bump                                                  | merge/push to `main` (Deploy sites workflow)         |
| **Check registry**                                                                         | `pnpm packages:status`                               |
| **Re-run publish after fixing the secret**                                                 | Actions → Release packages → Run workflow            |

Before shipping package changes:

```bash
pnpm changeset          # if you changed publishable packages
git add -A && git commit -m "feat: ..."
git push -u origin HEAD # open / update the PR
```

`pnpm publish:packages` is a fallback: `version-packages` → `build` → `test` → `typecheck` → `changeset publish` → `chore: release packages` → `git push` + tags. Prefer fixing the Actions secret instead.

## GitHub setup (required for cloud publish)

| Item                            | Purpose                                                                                                                                                                                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Secret `NODE_AUTH_TOKEN`**    | Same classic PAT in **GitHub → Settings → Secrets → Actions** and local **`.env`**. Scopes: `read:packages`, `write:packages`, `repo`. Without it, `release.yml` fails; without `read:packages`, publish fails with **403 read_package**. `GITHUB_TOKEN` is not enough for this registry. |
| **Pages → GitHub Actions**      | One-time repo setting so `docs.yml` can deploy the dashboard after each release.                                                                                                                                                                                                          |
| **Branch protection on `main`** | Optional but recommended so local and cloud both use PRs.                                                                                                                                                                                                                                 |

## Client apps

Upgrade explicitly after a release; set `NODE_AUTH_TOKEN` and scoped `.npmrc` in CI.

Do not use broad automatic dependency updates in client production branches.
