# Client onboarding

## Authenticate to GitHub Packages

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` in `.env` (copy from `.env.example`) to a GitHub token with `read:packages`. Use `NODE_AUTH_TOKEN` in `.npmrc`, not `GITHUB_TOKEN`. For terminal `npm`/`pnpm` commands, export the token in your shell; `agency init` reads `.env` for installs.

## Integrate an existing app

```bash
pnpm add -D @dechasaejara/cli@0.2.0
pnpm exec agency init --framework next --brand client-alpha --version 0.2.0
pnpm exec agency doctor
```

`init` upgrades stale semver ranges, adds themes, installs the CLI, and falls back to `layout.mehbub.example.tsx` when the root layout is not safe to patch automatically.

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

## Upgrade safely

1. Read the changelog / Changeset notes.
2. Bump pinned versions deliberately.
3. Run `agency doctor` to catch deprecated tokens, missing peers, and outdated theme schemas.
4. Run the client app's test suite before deploying.
