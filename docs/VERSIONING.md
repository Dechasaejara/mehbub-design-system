# Versioning

Packages under `@dechasaejara/*` follow Semantic Versioning during and after the `0.x` window.

## Release bumps

| Change                                                                      | SemVer |
| --------------------------------------------------------------------------- | ------ |
| Bug fixes, non-visual token value corrections                               | patch  |
| Additions, new aliases, deprecations, maturity promotions, beta API changes | minor  |
| Removals, renames without alias, behavior or CSS variable contract breaks   | major  |

## Maturity

- **alpha** — exported only from `@dechasaejara/react/experimental` (and native equivalent). No stability promise.
- **beta** — on the main entry; API may still refine with minors.
- **stable** — covered by SemVer guarantees.
- **deprecated** — remains exported with `@deprecated` / `$deprecated` and a `replacedBy` path for at least one minor before removal.

## Tokens

Token renames in a minor keep the previous name as a deprecated alias. Removals of tokens or CSS variables without an alias require a major bump. CI compares `registry/baselines` against the current export and token manifests.

## Client pinning

Pin exact versions in production client apps. Upgrade deliberately after running `agency doctor` and reviewing the changelog.
