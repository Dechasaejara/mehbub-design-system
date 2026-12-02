# Release process

## Push-to-publish on `main`

Every push to `main` (except the bot commit `chore: release packages`) runs **Release packages**:

1. CI gates: `build`, `test`, `typecheck`, `lint`
2. If pending Changesets exist → `pnpm version-packages` (bumps versions on `main`)
3. `pnpm release` → publishes any `@dechasaejara/*` versions not yet on GitHub Packages
4. Commits changelogs / version bumps back to `main` when Changesets were applied
5. Pushes package tags

There is **no separate “chore: release packages” PR** to merge.

## Author flow

1. Create a feature branch.
2. Make changes and tests.
3. Add a Changeset for every publishable package affected (`pnpm changeset`).
4. Open a PR; CI validates.
5. Merge to `main` → release workflow versions (if needed) and publishes.

## One command (run locally — no need to ask the agent)

Pick one path after your changes are **committed** on `main` (include `.changeset/*.md` when publishing packages).

| Goal                                                                                          | Command                                        |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Push only** — let GitHub Actions version + publish (needs Actions secret `NODE_AUTH_TOKEN`) | `pnpm ship`                                    |
| **Publish from your machine** — version, build, publish, push main + tags (uses `.env` token) | `pnpm publish:packages`                        |
| **Dashboard/docs only** — no package bump                                                     | `git push origin main` (Deploy sites workflow) |
| **Check registry**                                                                            | `pnpm packages:status`                         |

Before `pnpm ship` or `pnpm publish:packages`:

```bash
pnpm changeset          # if you changed publishable packages
git add -A && git commit -m "feat: ..."
```

`pnpm publish:packages` runs: `version-packages` (when Changesets exist) → `build` → `test` → `typecheck` → `changeset publish` → `chore: release packages` commit if needed → `git push` + tags.

On Windows, if `pnpm release` fails with 401, ensure the shell sees the token:

```bash
export NODE_AUTH_TOKEN="$(grep NODE_AUTH_TOKEN .env | cut -d= -f2-)"
pnpm publish:packages
```

Or rely on `publish:packages` alone — it loads `.env` automatically.

## GitHub setup (required)

| Item                         | Purpose                                                                                                                                                                                                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Secret `NODE_AUTH_TOKEN`** | Same classic PAT in **GitHub → Settings → Secrets → Actions** and local **`.env`**. Scopes: `read:packages`, `write:packages`, `repo`. Without `read:packages`, `changeset publish` fails with **403 read_package** and new packages (e.g. `brand-egms`) never ship. |
| **Pages → GitHub Actions**   | One-time repo setting so `docs.yml` can deploy the dashboard after each release.                                                                                                                                                                                     |

## Client apps

Upgrade explicitly after a release; set `NODE_AUTH_TOKEN` and scoped `.npmrc` in CI.

Do not use broad automatic dependency updates in client production branches.
