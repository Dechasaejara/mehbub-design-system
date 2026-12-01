# Client onboarding

## Authenticate to GitHub Packages

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` to a GitHub token with `read:packages`.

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
