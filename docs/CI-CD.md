# CI/CD operations

## Pull requests (`ci.yml`)

Installs with a frozen lockfile, then runs format check, lint, typecheck, tests, builds, token validation, dependency boundary checks, stale-reference checks, SemVer surface checks, package validation, docs build, and uploads a build report. Never publishes packages.

## Releases (`release.yml`)

1. On every `main` push, the `release` job runs in the `package-release` environment (required reviewers).
2. After build/test, `changesets/action` either opens/updates the `chore: release packages` PR (when changesets remain) or publishes `@dechasaejara/*` to GitHub Packages with `GITHUB_TOKEN` (when versions were already bumped).
3. On publish, tags are pushed and a job summary lists published packages.

## Documentation (`docs.yml`)

Builds Storybook and deploys to GitHub Pages. Enable Pages with **GitHub Actions** as the source.

## Playground (`playground.yml`)

Builds the dashboard static export and uploads a `playground-static` artifact. Set repository variable `PLAYGROUND_DEPLOY=true` to also deploy via the `playground` environment. Note that a repository can only have one active GitHub Pages deployment; prefer docs Pages unless you intentionally switch the playground on.
