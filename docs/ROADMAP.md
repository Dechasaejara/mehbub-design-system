# Roadmap

## Starter baseline

- [x] Monorepo and workspace configuration
- [x] Semantic theme contract
- [x] Initial web Button, Card, Input
- [x] Initial native Button, Card, Input
- [x] Two sample client brand packages
- [x] Dashboard studio (component docs + live examples)
- [x] CLI client folder generator
- [x] CI and Changesets release workflow

## Next engineering milestones

- [ ] Generate and commit pnpm-lock.yaml (required before enabling frozen-lockfile CI)
- [ ] Run install/build/test in CI and resolve platform/toolchain issues
- [x] Validate brand token JSON and generate CSS, TypeScript, and React Native token outputs
- [ ] Adopt Style Dictionary for token transformations once its dependency and frozen lockfile can be updated together
- [ ] Add component coverage, keyboard tests, accessibility checks
- [ ] Add native Expo example with component gallery
- [ ] Add dashboard authentication, RBAC, persistence, audit log
- [ ] Add asset upload/approval pipeline
- [ ] Add client package access policies and private publishing test
- [ ] Add visual regression and browser/device matrix
