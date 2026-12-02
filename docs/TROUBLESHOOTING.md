# Troubleshooting

## `NODE_AUTH_TOKEN` warnings

`.npmrc` references `${NODE_AUTH_TOKEN}`. Local installs of public workspace packages work without it; private GitHub Packages installs require the token in the environment.

## Release workflow fails in 0 seconds

Ensure `if:` expressions in workflow YAML are valid. Quoted expressions such as `${{ startsWith(github.event.head_commit.message, 'chore: release packages') }}` are required when the value contains `: `.

## Package export validation fails

Build packages first (`pnpm build`), then run `pnpm validate:packages`. Exports pointing at `dist/**` must exist on disk.

## Dashboard looks unstyled or routes 404 on GitHub Pages

Project Pages are served under `https://<owner>.github.io/<repo>/`, not the domain root. The **Deploy sites** workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo>` when building the dashboard so `/_next/*` assets resolve correctly. Use `next/link` for internal routes (not raw `<a href="/...">`).

Studio URL: `https://dechasaejara.github.io/mehbub-design-system/`  
Component docs live in the dashboard at `https://dechasaejara.github.io/mehbub-design-system/components/`.

## Brand tokens rejected

Run `pnpm tokens:validate`. Legacy brand files are still accepted with a warning; migrate with `pnpm tokens:migrate`.
