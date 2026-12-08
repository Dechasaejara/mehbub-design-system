# Authentication for GitHub Packages

Packages publish under `@dechasaejara/*` on `https://npm.pkg.github.com`.

## Consumer `.npmrc`

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Use a GitHub PAT (or fine-grained token) with `read:packages`. Never commit the token.

## CI

`release.yml` must use repository secret **`NODE_AUTH_TOKEN`** (classic PAT: `read:packages`, `write:packages`, `repo`). Map it into the job env as `NODE_AUTH_TOKEN` when using `actions/setup-node` with `registry-url: https://npm.pkg.github.com`.

Do not rely on `GITHUB_TOKEN` for publishing `@dechasaejara/*` here: Changesets `npm info` fails with **403 `read_package`**. Consumer workflows in other repos can still use a read-only PAT or a carefully scoped token.

## Local development

```bash
export NODE_AUTH_TOKEN="$(gh auth token)"
pnpm install
```

Verify without printing secrets:

```bash
gh auth status
# npm whoami --registry=https://npm.pkg.github.com  # only when a token is configured
```
