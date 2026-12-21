# Publishing `@dechasaejara/*`

## Flow

1. Push Changesets + code to `main` (`pnpm ship` or merge).
2. **Release packages** runs automatically on that `main` push when pending Changesets exist. Manual fallback: **Actions → Release packages → Run workflow**, or `pnpm release:publish`.
3. That applies Changesets, publishes `@dechasaejara/*`, and commits version bumps when needed.
4. `docs.yml` redeploys the dashboard studio as needed.

Primary path: [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md).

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
