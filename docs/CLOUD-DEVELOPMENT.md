# Cloud development (primary flow)

Cloud agents and local Cursor share one GitHub source of truth. **Completed, CI-passing work lands directly on `main` (no PR review/merge step).** Package publish stays **manual and on-demand**.

## Land on `main`

| Step             | What happens                                                                    |
| ---------------- | ------------------------------------------------------------------------------- |
| Develop          | Commit on `main`, or on a short-lived branch                                    |
| Validate         | `pnpm test && pnpm build` (and `pnpm ship` runs build/test/typecheck)           |
| Land             | Push/`pnpm ship` → **`origin/main`** directly                                   |
| Publish packages | **Only when you choose:** Actions → Release packages, or `pnpm release:publish` |

Push to `main` never publishes `@dechasaejara/*`. `release.yml` is `workflow_dispatch` only.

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

# when you want packages on GitHub Packages:
# Actions → Release packages → Run workflow
# or:
pnpm release:publish
```

## Related docs

- [`RELEASES.md`](./RELEASES.md) — manual release steps
- [`CI-CD.md`](./CI-CD.md) — workflow map
- [`PUBLISHING.md`](./PUBLISHING.md) — registry details
- [`AGENTS.md`](../AGENTS.md) — repo map for agents
