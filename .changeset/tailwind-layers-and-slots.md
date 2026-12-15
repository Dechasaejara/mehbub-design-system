---
"@dechasaejara/react": minor
---

Enable first-class Tailwind CSS customization across all components (zero Tailwind dependency in `@dechasaejara/react`):

- Wrap `styles.css` in `@layer agency.components` and presets in `@layer agency.presets` so Tailwind utilities (`@layer utilities`) and unlayered app CSS override component defaults cleanly without `!important`.
- Add opt-in Tailwind v4 token bridge at `@dechasaejara/react/tailwind.css` (`bg-agency-primary`, `bg-agency-surface`, `text-agency-muted`, `border-agency-border`, `rounded-agency-md`, `shadow-agency-sm`, etc.).
- Add typed `classNames` slot prop to compound components (`Input`, `TextArea`, `Select`/`Combobox`, `DateField`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `DialogContent`, `FormModal`, `Tabs`, `Accordion`, `ToastProvider`/`Toaster`).
