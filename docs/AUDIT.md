# Repository audit (updated)

Audit refreshed during the Mehbub platform automation work.

## Findings addressed

- Scope standardized on `@dechasaejara/*` with `mehbub.config.json` as the source of truth.
- Stale `@agency`, `@mehubub`, and `mehubub.dev` references removed or gated by `pnpm check:stale`.
- Dual ESM/CJS package exports, `files` allowlists, and publish metadata standardized.
- Three-tier DTCG tokens, theme `extendTheme`, accessible React primitives, maturity registry, and SemVer surface checks added.
- Release and docs workflows separated from package publishing.
- Tracked `.turbo` artifacts removed from git.

## Remaining manual actions

1. **Required for cloud publish:** set repository secret `NODE_AUTH_TOKEN` to a raw classic PAT `ghp_…` (`read:packages`, `write:packages`, `repo`) — see [`CLOUD-DEVELOPMENT.md`](./CLOUD-DEVELOPMENT.md). Paste the token only (not `NODE_AUTH_TOKEN=…`).
2. Publish is **manual only**: **Actions → Release packages → Run workflow**, or `pnpm release:publish` on `main`.
3. Enable GitHub Pages with **GitHub Actions** as the source (see `docs/CI-CD.md`) if not already.
4. Configure branch protection on `main` (require PR + CI) so local and cloud share one flow.
5. Delete stale merged remote branches (`cursor/mehbub-platform-automation-7fbc`, `integrate/automation-foundation`, `codex/foundation-consumer-deploy`) when unused.
