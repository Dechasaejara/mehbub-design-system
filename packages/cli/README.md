# Mehbub Design CLI

Install the CLI from GitHub Packages and run it with `pnpm exec agency` (or `npx agency` when your registry setup supports it). The package scope follows the GitHub owner, `@dechasaejara`; Mehbub is the product name.

```sh
pnpm add -D @dechasaejara/cli
pnpm exec agency --help
```

## Upgrade path (preferred)

Consumers should upgrade with the CLI only — no manual `package.json` / patch / CSS edits:

```sh
pnpm exec agency update
agency doctor
```

`agency update`:

1. Loads `NODE_AUTH_TOKEN` (or `GITHUB_TOKEN`) from `.env` / `.env.local` and injects it into the package-manager child env so `.npmrc` `${NODE_AUTH_TOKEN}` works.
2. Installs `@dechasaejara/react`, `brand-*`, `themes`, and `cli` each at their own `@latest` (never one shared semver).
3. Removes stale `pnpm` patches for `@dechasaejara/*` so `ERR_PNPM_UNUSED_PATCH` cannot block upgrades.
4. Ensures a single `@import "@dechasaejara/react/styles.css"` and `AppProviders` when missing (does not overwrite user pages).

`agency doctor` reports missing token, stale patches, and version lag vs latest. `agency doctor --fix` applies safe cleanups (npmrc, patches, CSS import).

`agency init --force-install` remains available for first-time / repair installs and also clears scoped patches.

## Workflows

### Integrate a project

```sh
agency init --brand client-alpha --dry-run
agency init --framework next --brand client-alpha --force-install
agency init --framework expo --brand client-alpha --no-cli
```

For private GitHub Packages, put `NODE_AUTH_TOKEN` in `.env` or `.env.local`. Never commit the token.

### Diagnose integration

```sh
agency doctor
agency doctor --fix
agency doctor --json
```

### Find and add components

```sh
agency components
agency add Button
```

### Scaffold a brand package

```sh
agency create-client --name client-greenfield
```

## Command reference

| Command                  | Purpose                                             |
| ------------------------ | --------------------------------------------------- |
| `agency update`          | Upgrade design-system packages to each `@latest`    |
| `agency init`            | First-time / repair install and provider/CSS wiring |
| `agency doctor [--fix]`  | Report (and optionally fix) setup issues            |
| `agency components`      | List supported React components                     |
| `agency add <component>` | Write an import and usage example                   |
| `agency create-client`   | Create a client brand package scaffold              |

All commands support `agency --help`; the published CLI version is available with `agency --version`.
