---
"@dechasaejara/react": minor
"@dechasaejara/themes": minor
---

- Add chart primitives `BarChart` (vertical and horizontal), `DonutChart`, and `Sparkline`. They use theme tokens and expose `role="img"` with an accessible label.
- Add `neumorphism` and `neobrutalism` and `bento` design style presets. Every style preset now has explicit light and dark rules for cards, buttons, inputs, tabs, and badges.
- Fix `Inline` / `Stack` named gaps (`xs`, `sm`, `md`, `lg`, `xl`). Previously `gap="sm"` resolved to an invalid CSS value and collapsed to zero.
- Restyle the studio sidebar: independent scroll with a sticky rail, deeper navy surface, and clearer active and hover states.
- Card headers stack title over description. Outlined cards use the surface color so they separate from the page canvas.
- Button: disabled buttons now read as clearly disabled, and loading buttons keep their label next to the spinner.
- Dark palette: the `dark` mode defaults move to a deeper canvas (`#090D16`), a higher-contrast surface (`#111827`), and brighter semantic accents.
