# Client onboarding

## Authenticate to GitHub Packages

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Put `NODE_AUTH_TOKEN` in `.env` (copy from `.env.example`) to a GitHub token with `read:packages`. Use `NODE_AUTH_TOKEN` in `.npmrc`, not `GITHUB_TOKEN`. `agency update` / `agency init` load `.env` and inject the token into package-manager installs.

## Integrate an existing app

```bash
pnpm add -D @dechasaejara/cli@latest
pnpm exec agency init --framework next --brand client-alpha --force-install
pnpm exec agency doctor
```

## Upgrade later (only path you need)

```bash
pnpm exec agency update
agency doctor
```

`update` installs each `@dechasaejara/*` package at its own `@latest`, clears stale pnpm patches, and ensures a single `@import "@dechasaejara/react/styles.css"` plus `AppProviders` when missing (without overwriting user pages).

## Create an app

From a published CLI (after first release):

```bash
pnpm dlx @dechasaejara/cli create my-client-app --template next --brand client-alpha
```

Until published, use the local binary:

```bash
pnpm --filter @dechasaejara/cli build
node packages/cli/dist/index.js create my-client-app --template next --brand client-alpha
```

## Create a brand package

```bash
pnpm create-client --name=client-greenfield
pnpm tokens:build
pnpm --filter @dechasaejara/brand-client-greenfield build
```

Brand packages stay lightweight: DTCG token overrides, assets, and a theme export. Do not copy component source into brand packages.
