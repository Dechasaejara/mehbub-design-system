# Architecture and boundaries

## Package dependency direction

```
tokens → themes → utils/icons → react / react-native → brand-* → apps/examples
```

- `tokens` has no runtime dependency on platform packages.
- `themes` defines the semantic theme contract, `createTheme`, `extendTheme`, and CSS-variable mapping.
- `react` and `react-native` depend on `themes` (and `utils`/`icons` as needed); they do not depend on client brand packages.
- `brand-*` packages depend on `themes` only and export brand configuration plus assets.
- `cli` has no runtime dependency on UI packages.
- Client applications depend on the UI package and brand package they are authorized to use.

Enforce with `pnpm check:deps`.

## Client isolation

A client brand package should contain only that client's approved brand configuration and distributable assets. Keep confidential client source code and unreleased assets in a separate private repository or access-controlled package.

## Theme contract

Components consume semantic roles such as `primary`, `surface`, `text`, and `border`, not named brand colors. Use `extendTheme(base, overrides)` for non-mutating overrides.

## Platform parity

Web and native packages expose equivalent concepts where appropriate. They are not required to share DOM/CSS implementations. Shared packages compile without DOM libs.
