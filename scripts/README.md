# Mehbub toolkit scripts

These scripts help agency developers initialize client apps, scaffold brands, validate packages, and diagnose workspace health.

## Land code and publish packages

Preferred flow (no PRs):

```bash
pnpm ship              # build/test/typecheck + push origin/main
pnpm release:publish   # optional local publish on main (or Actions → Release packages)
```

`pnpm run deploy:design-system` is a legacy Windows helper; prefer `pnpm ship`. Publishing runs automatically on push to `main` when pending Changesets exist; **Release packages** can still be dispatched manually.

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
