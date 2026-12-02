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

## GitHub setup (required)

| Item | Purpose |
|------|---------|
| **Secret `NODE_AUTH_TOKEN`** (local only) | PAT with `read:packages` + `write:packages` + `repo` in repo root `.env` for `pnpm packages:status` and local publish. **CI publish uses `GITHUB_TOKEN`** — do not point the Actions secret at a PAT missing `read:packages` or releases will fail with 403. |
| **Pages → GitHub Actions** | One-time repo setting so `docs.yml` can deploy the dashboard after each release. |

## Client apps

Upgrade explicitly after a release; set `NODE_AUTH_TOKEN` and scoped `.npmrc` in CI.

Do not use broad automatic dependency updates in client production branches.