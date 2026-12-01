# Repository audit (updated)

Audit refreshed during the Mehbub platform automation work.

## Findings addressed

- Scope standardized on `@dechasaejara/*` with `mehbub.config.json` as the source of truth.
- Stale `@agency`, `@mehubub`, and `mehubub.dev` references removed or gated by `pnpm check:stale`.
- Dual ESM/CJS package exports, `files` allowlists, and publish metadata standardized.
- Three-tier DTCG tokens, theme `extendTheme`, accessible React primitives, maturity registry, and SemVer surface checks added.
- Release workflow YAML fixed; docs and playground workflows separated.
- Tracked `.turbo` artifacts removed from git.

## Remaining manual actions

1. Create the GitHub Environment `package-release` with required reviewers.
2. Enable GitHub Pages (Source: GitHub Actions).
3. Optionally create Environment `playground` and set `PLAYGROUND_DEPLOY`.
4. Configure branch protection on `main`.
5. Confirm package write access for Actions on first publish.
