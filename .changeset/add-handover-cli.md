---
"@dechasaejara/cli": minor
---

Add `agency handover` command for self-maintainable client handovers:

- Vendors all installed `@dechasaejara/*` packages (including transitive scoped deps) as local `.tgz` tarballs and rewrites `package.json` + `pnpm.overrides` to `file:` references.
- Copies an MIT-licensed source snapshot of each vendored package into `vendor/design-system/source/` (opt-out via `--no-source`).
- Removes private GitHub Packages registry/token lines from `.npmrc`.
- Generates a self-contained `HANDOVER.md`.
- Updates `agency components` catalog with the new Phase 2/3 components.
