# Release process

## Manual publish only

Packages are **never** auto-published on push to `main`. Code lands on `main` directly; you publish tested versions on demand:

1. Commit + `pnpm ship` (or push) to `main` after local build/test/typecheck.
2. When ready: **Actions → Release packages → Run workflow**, or `pnpm release:publish`.

`release.yml` (`workflow_dispatch` only) then:

1. Runs `build`, `test`, `typecheck`, and `lint`
2. Validates `NODE_AUTH_TOKEN` is raw `ghp_…` or `github_pat_…`
3. Applies pending Changesets when present
4. Re-runs build/test/typecheck after a version bump
5. Publishes `@dechasaejara/*` and commits `chore: release packages` + tags

## Author flow

1. Work on `main` (or a short-lived branch that `pnpm ship` fast-forwards into `main`).
2. Add a Changeset when publishable packages change (`pnpm changeset`).
3. `pnpm ship` → validates and pushes `origin/main`.
4. Publish when ready (Actions or `pnpm release:publish`).

## Commands

| Goal                                 | Command                                   |
| ------------------------------------ | ----------------------------------------- |
| **Land on main** (validate + push)   | `pnpm ship`                               |
| **Publish from Actions (preferred)** | Actions → Release packages → Run workflow |
| **Publish from machine (on `main`)** | `pnpm release:publish`                    |
| **Check registry**                   | `pnpm packages:status`                    |

```bash
pnpm changeset
git add -A && git commit -m "feat: ..."
pnpm ship
# later, when ready to publish:
pnpm release:publish
# or Actions → Release packages → Run workflow
```

`pnpm release:publish` requires `.env` with `NODE_AUTH_TOKEN=ghp_…` (token only).

## GitHub setup

| Item                         | Purpose                                                                 |
| ---------------------------- | ----------------------------------------------------------------------- |
| **Direct pushes to `main`**  | Turn off required PRs so cloud/local can push tested commits to main    |
| **Secret `NODE_AUTH_TOKEN`** | Raw `ghp_…` PAT (`read:packages`, `write:packages`, `repo`) for publish |
| **Pages → GitHub Actions**   | Dashboard deploy via `docs.yml`                                         |
