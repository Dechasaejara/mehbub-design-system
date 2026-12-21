# Release process

## Auto-publish on `main`

Packages publish automatically when a push or merge lands on `main` **and** pending Changesets exist:

1. Commit + `pnpm ship` (or merge a PR) to `main` after local build/test/typecheck.
2. `release.yml` runs on that `main` push (and still supports **Actions → Release packages → Run workflow**).

Loop protection:

- Skip when the commit message starts with `chore: release packages` or the actor is `github-actions[bot]`.
- If there are no pending `.changeset/*.md` files (excluding `README.md`), the automatic run exits as a no-op.

`release.yml` then:

1. Runs `build`, `test`, `typecheck`, and `lint`
2. Validates `NODE_AUTH_TOKEN` is raw `ghp_…` or `github_pat_…`
3. Applies pending Changesets when present
4. Re-runs build/test/typecheck after a version bump
5. Publishes `@dechasaejara/*` and commits `chore: release packages` + tags

Local fallback: `pnpm release:publish`.

## Author flow

1. Work on `main` (or a short-lived branch that `pnpm ship` fast-forwards into `main`).
2. Add a Changeset when publishable packages change (`pnpm changeset`).
3. `pnpm ship` or merge to `main` → CI validates; Release packages publishes when Changesets are present.

## Commands

| Goal                                 | Command                                   |
| ------------------------------------ | ----------------------------------------- |
| **Land on main** (validate + push)   | `pnpm ship`                               |
| **Publish from Actions (manual)**    | Actions → Release packages → Run workflow |
| **Publish from machine (on `main`)** | `pnpm release:publish`                    |
| **Check registry**                   | `pnpm packages:status`                    |

```bash
pnpm changeset
git add -A && git commit -m "feat: ..."
pnpm ship
# merge/push to main auto-publishes when Changesets exist
# fallback:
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
