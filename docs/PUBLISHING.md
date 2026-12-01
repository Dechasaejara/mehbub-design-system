# Publishing `@dechasaejara/*`

## Flow

1. Land feature PRs with Changesets describing the SemVer impact.
2. On `main`, `release.yml` runs `changesets/action`:
   - If unpublished changesets remain, it opens or updates the `chore: release packages` PR.
   - If the version PR was merged (versions bumped, changesets consumed), it runs `pnpm release` and publishes to GitHub Packages.
3. The job uses the `package-release` environment (required reviewers).
4. Tags are pushed and a job summary lists published packages.

## Local dry-run

```bash
pnpm build
pnpm validate:packages
pnpm --filter @dechasaejara/react exec npm pack --dry-run
```

Do not run a real `changeset publish` from a developer laptop against production unless intentionally releasing.

## Access

- `access: restricted` in `.changeset/config.json`
- First publish may require confirming package visibility under the `Dechasaejara` GitHub org/user Packages settings
