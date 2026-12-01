# Repository structure

```
mehbub.config.json          # scope, registry, repository source of truth
packages/
  tokens/                   # DTCG three-tier tokens
  themes/                   # createTheme / extendTheme
  utils/ icons/             # shared helpers (DOM-free)
  react/ react-native/      # platform primitives
  brand-client-*/           # lightweight brand overrides + assets
  cli/                      # @dechasaejara/cli (bin: agency)
apps/
  docs/                     # Storybook
  dashboard/                # static playground (output: export)
examples/
  next-app/                 # consumer example (build-verified)
registry/
  components.json           # maturity registry
  baselines/                # SemVer export/token baselines
scripts/                    # doctor, tokens, validate, generators
docs/                       # architecture and operations guides
.github/workflows/          # ci, release, docs, playground
```

Layer order is enforced by `pnpm check:deps`. Scope consistency is enforced by `pnpm check:stale` and `mehbub.config.json`.
