# Troubleshooting

## `NODE_AUTH_TOKEN` warnings

`.npmrc` references `${NODE_AUTH_TOKEN}`. Local installs of public workspace packages work without it; private GitHub Packages installs require the token in the environment.

## Release workflow fails in 0 seconds

Ensure `if:` expressions in workflow YAML are valid. Quoted expressions such as `${{ startsWith(github.event.head_commit.message, 'chore: release packages') }}` are required when the value contains `: `.

## Package export validation fails

Build packages first (`pnpm build`), then run `pnpm validate:packages`. Exports pointing at `dist/**` must exist on disk.

## Static playground 404s under GitHub Pages

Set `NEXT_PUBLIC_BASE_PATH` to the repository Pages base path (for example `/mehbub-design-system`) and use `next/link` for internal navigation.

## Brand tokens rejected

Run `pnpm tokens:validate`. Legacy brand files are still accepted with a warning; migrate with `pnpm tokens:migrate`.
