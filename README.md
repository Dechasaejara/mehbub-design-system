# Mehbub Design System

A multi-brand, multi-platform design-system monorepo for a design and software development agency.

**npm scope:** `@dechasaejara/*` (GitHub Packages)  
**Product name:** Mehbub Design System  
**Config:** [`mehbub.config.json`](./mehbub.config.json)

## What is included

- Three-tier DTCG design tokens (`@dechasaejara/tokens`)
- Semantic themes with non-mutating `extendTheme`
- Accessible React components with `asChild` / Slot support
- React Native primitives
- Client brand packages (`client-alpha`, `client-beta`)
- Single CLI (`@dechasaejara/cli`, bin `agency`)
- Dashboard studio (component docs and brands) deployed to GitHub Pages
- Changesets + GitHub Actions release workflows

## Requirements

- Node.js 20+
- pnpm 9+
- GitHub account with Packages access for private installs

## Quick start

```bash
corepack enable
pnpm install
pnpm build
pnpm test
pnpm run doctor
```

## Use web components

```tsx
import { AgencyProvider, Button, Card, Input } from "@dechasaejara/react";
import "@dechasaejara/react/styles.css";
import { ClientAlphaTheme } from "@dechasaejara/brand-client-alpha";

export function ContactPanel() {
  return (
    <AgencyProvider theme={ClientAlphaTheme}>
      <Card>
        <Input label="Email" placeholder="you@example.com" />
        <Button>Send inquiry</Button>
      </Card>
    </AgencyProvider>
  );
}
```

## CLI

```bash
pnpm --filter @dechasaejara/cli build
node packages/cli/dist/index.js create my-app --template next --brand client-alpha --dry-run
node packages/cli/dist/index.js doctor --json
```

After the package is published and authenticated:

```bash
pnpm dlx @dechasaejara/cli create my-app --template next --brand client-alpha
```

## Workspace commands

| Command                                            | Purpose                        |
| -------------------------------------------------- | ------------------------------ |
| `pnpm build` / `test` / `lint` / `typecheck`       | Turbo pipelines                |
| `pnpm tokens:validate` / `tokens:build`            | DTCG token pipeline            |
| `pnpm check:deps` / `check:stale` / `check:semver` | Governance checks              |
| `pnpm validate:packages`                           | Pack + publint/attw validation |
| `pnpm create-client --name=client-x`               | Scaffold a brand package       |
| `pnpm --filter @dechasaejara/dashboard build`      | Build dashboard studio         |

## Private registry authentication

```ini
@dechasaejara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

## Cursor Cloud & agents

**Primary flow is direct-to-`main`** (no PR management). Details: [`docs/CLOUD-DEVELOPMENT.md`](./docs/CLOUD-DEVELOPMENT.md).

```bash
pnpm install
pnpm run dev          # dashboard studio
pnpm changeset        # when publishable packages change
git add -A && git commit -m "feat: ..."
pnpm ship             # build/test/typecheck + push origin/main
```

`ci.yml` / `docs.yml` run on `main` pushes. Package publish is **manual**: **Actions → Release packages → Run workflow**, or `pnpm release:publish`.

Agent-oriented map: [`AGENTS.md`](./AGENTS.md).

## Documentation

See [`docs/`](./docs/) for architecture, tokens, versioning, onboarding, CI/CD, and troubleshooting.
