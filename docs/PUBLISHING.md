# Publishing `@dechasaejara/*`

## Flow

1. Land feature PRs with Changesets describing the SemVer impact (cloud agent or local).
2. On `main`, `release.yml` applies pending Changesets, publishes `@dechasaejara/*` to GitHub Packages, and commits version bumps when needed.
3. `docs.yml` then redeploys the dashboard studio to GitHub Pages (also on package/registry/dashboard changes without waiting for release).
4. Tags are pushed and a job summary lists published packages.

Primary path: [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md). Local `pnpm publish:packages` is emergency-only when Actions cannot publish.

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
