# Design tokens

`@dechasaejara/tokens` uses a three-tier W3C Design Tokens Community Group (DTCG) model.

## Tiers

1. **Primitive** — raw values (`color.blue.600`, `spacing.4`, `radius.md`).
2. **Semantic** — role aliases (`color.bg.surface`, `color.text.primary`, `color.action.primary`).
3. **Component** — component aliases (`button.bg`, `input.border`).

Leaves use `$value`, `$type`, optional `$description`, and `$deprecated`. Aliases use `{path.to.token}` syntax. Dark-mode values live under `$extensions["com.dechasaejara.mode.dark"]`.

## Commands

```bash
pnpm tokens:validate
pnpm tokens:build
pnpm tokens:migrate   # convert legacy brand.tokens.json to DTCG
```

## CSS variables

Preferred semantic names use the `--agency-` namespace, for example `--agency-color-bg-surface` and `--agency-button-bg`. Deprecated compatibility aliases such as `--agency-color-primary` remain during the `0.x` → `1.0` window.
