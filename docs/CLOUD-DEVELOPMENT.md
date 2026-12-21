# Cloud development (primary flow)

Cloud agents and local Cursor share one GitHub source of truth. **Completed, CI-passing work lands directly on `main` (no PR review/merge step).** Package publish runs automatically on `main` when pending Changesets exist.

## Land on `main`

| Step             | What happens                                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| Develop          | Commit on `main`, or on a short-lived branch                                                                   |
| Validate         | `pnpm test && pnpm build` (and `pnpm ship` runs build/test/typecheck)                                          |
| Land             | Push/`pnpm ship` → **`origin/main`** directly                                                                  |
| Publish packages | **Automatic** on `main` when Changesets exist; fallback: Actions → Release packages, or `pnpm release:publish` |

`release.yml` runs on push to `main` (no-op without Changesets) and on `workflow_dispatch`.

## GitHub settings (required for direct-to-main)

Disable “Require a pull request before merging” on `main` (or allow the pushing identity to bypass), otherwise `git push origin main` / `pnpm ship` will be rejected. Local `ship` already runs build/test/typecheck.

## Required one-time setup (publish)

1. Classic PAT (`ghp_…`) with `read:packages`, `write:packages`, and `repo`.
2. Repository Actions secret **`NODE_AUTH_TOKEN`** = raw token only (not `NODE_AUTH_TOKEN=ghp_…`).
3. Pages source: **GitHub Actions**.

## Day-to-day

```bash
# on main (preferred)
pnpm changeset          # when publishable packages change
git add -A && git commit -m "feat: ..."
pnpm ship               # validate + push origin/main

# merge/push to main auto-publishes when Changesets exist
# fallback:
# Actions → Release packages → Run workflow
# or:
pnpm release:publish
```

## Related docs

- [`RELEASES.md`](./RELEASES.md) — release steps
- [`CI-CD.md`](./CI-CD.md) — workflow map
- [`PUBLISHING.md`](./PUBLISHING.md) — registry details
- [`AGENTS.md`](../AGENTS.md) — repo map for agents
