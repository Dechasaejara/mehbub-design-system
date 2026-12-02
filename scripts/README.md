# Mehbub toolkit scripts

These scripts help agency developers initialize client apps, scaffold brands, validate packages, and diagnose workspace health.

## Deploy a design-system release

From a feature branch, run `pnpm run deploy:design-system`. The script stages only Changesets, packages, dashboard/docs app source, docs, README, and scripts; excludes `.turbo` logs and unrelated files; pushes the branch; creates and merges the code PR after checks; merges the Changesets release PR; and waits for package publishing to finish. It requires GitHub CLI (`winget install --id GitHub.cli --exact`, then `gh auth login`) and asks for `DEPLOY` before pushing. After merge, `release.yml` publishes packages on `main` and `docs.yml` redeploys the dashboard to GitHub Pages.

## Requirements

- Node.js 20+
- npm, pnpm, or yarn
- Access to GitHub Packages when installing private `@dechasaejara/*` packages

## Root scripts

```bash
pnpm doctor
pnpm check:deps
pnpm check:stale
pnpm validate:packages
pnpm create-client --name=client-name
pnpm create-component Button
pnpm tokens:validate
pnpm tokens:build
```

## Registry authentication

For GitHub Packages, add this to the consuming project's `.npmrc`:

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` in your shell or CI secrets. Never paste a token into a committed file.

## Supported integration modes

- **React:** creates `src/theme/AgencyProvider.tsx` and a setup guide.
- **Next.js App Router:** creates a provider module and setup notes. You still wrap the root layout children.
- **Expo / React Native:** creates a native provider and setup notes.

Existing files are never overwritten; review any `.mehbub-example` alternatives.

## Assumptions

Generated code expects:

- `@dechasaejara/react`: `AgencyProvider`, `Button`, `Card`, `Input`, and `styles.css`
- `@dechasaejara/react-native`: `AgencyNativeProvider`, `Button`, `Card`, `Input`
- `@dechasaejara/brand-<client-slug>`: `Client<PascalSlug>Theme` and `./native` export
