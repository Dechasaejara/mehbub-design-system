# Authentication for GitHub Packages

Packages publish under `@dechasaejara/*` on `https://npm.pkg.github.com`.

## Consumer `.npmrc`

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Use a GitHub PAT (or fine-grained token) with `read:packages`. Never commit the token.

## CI

GitHub Actions uses `GITHUB_TOKEN` with `packages: write` for publishing and `packages: read` for installs in private consumers. Set `NODE_AUTH_TOKEN` to that token when configuring `actions/setup-node` with `registry-url: https://npm.pkg.github.com`.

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
