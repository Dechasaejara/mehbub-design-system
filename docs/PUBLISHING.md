# Publishing `@dechasaejara/*`

## Flow

1. Land feature PRs with Changesets describing the SemVer impact (cloud agent or local).
2. Merge to `main` after CI is green (merge does **not** publish).
3. When ready, run **Actions → Release packages → Run workflow** (`workflow_dispatch` only). It applies Changesets, publishes `@dechasaejara/*` to GitHub Packages, and commits version bumps when needed.
4. `docs.yml` redeploys the dashboard studio (also on package/registry/dashboard changes without waiting for release).
5. Tags are pushed and a job summary lists published packages.

Primary path: [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md). Local equivalent: `pnpm release:publish`.

## Local dry-run

```bash
pnpm build
pnpm validate:packages
pnpm --filter @dechasaejara/react exec npm pack --dry-run
```

Do not run a real `changeset publish` from a developer laptop against production unless intentionally releasing as a fallback.

## Access

- `access: restricted` in `.changeset/config.json`
- First publish may require confirming package visibility under the `Dechasaejara` GitHub user Packages settings
- Actions must use secret `NODE_AUTH_TOKEN` (PAT with `read:packages` + `write:packages` + `repo`)
