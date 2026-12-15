---
"@dechasaejara/react": minor
---

Complete Phase 2 visual and API hardening across `Tag`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `Dialog`, `Tooltip`, and `Accordion`:

- `Tag`: `variant` (`subtle`/`solid`/`outline`), `size` (`sm`/`md`), `leading` slot, removable button (`onRemove` + localized `common.removeTag`).
- `Checkbox`: SVG checkmark + `indeterminate` dash, `size` (`sm`/`md`/`lg`), `description`, invalid styling.
- `Radio`/`RadioGroup`: `size` (`sm`/`md`/`lg`), `variant` (`default`/`card`), option `description`, group `hint`/`error`/`disabled`.
- `Switch`: `size` (`sm`/`md`/`lg`), `description`, `labelPosition` (`end`/`start`), elevated thumb & smooth transition.
- `Dialog`: `size` (`sm`/`md`/`lg`), `footer` slot, `asChild` trigger, backdrop blur & entry animation, localized `common.closeDialog`.
- `Tooltip`: all 4 `side` positions (`top`/`bottom`/`left`/`right`), `tone` (`dark`/`light`), smooth opacity/transform reveal.
- `Accordion`: `variant` (`card`/`bordered`/`flush`), per-item `disabled`, controlled `value`/`onValueChange`, hover & focus-visible states.
