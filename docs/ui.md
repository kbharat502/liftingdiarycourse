# UI Coding Standards

This document defines the UI rules for this project. These rules are not optional — follow them exactly.

## 1. shadcn/ui components only

**ONLY [shadcn/ui](https://ui.shadcn.com) components may be used for UI in this project. ABSOLUTELY NO custom components are to be created.**

- Every visual element (buttons, inputs, cards, dialogs, tables, menus, tooltips, forms, layout primitives, etc.) must come from shadcn/ui, installed under `@/components/ui` (see `components.json`).
- Do not hand-roll a component that duplicates or wraps what shadcn/ui already provides.
- If a needed component does not yet exist in `@/components/ui`, add it via the shadcn CLI (`npx shadcn add <component>`) rather than writing it from scratch.
- If shadcn/ui genuinely has no component for a need, stop and raise it rather than writing a custom one — do not silently create a bespoke component as a workaround.
- Plain HTML elements or ad-hoc `div`/`span` structures styled with Tailwind are not a substitute for a shadcn component when one exists for that purpose.
- Composition of multiple shadcn components into a page or feature (e.g. assembling `Card`, `Button`, and `Input` together on a page) is expected and fine — the restriction is on inventing new primitive UI components, not on arranging existing ones.

## 2. Date formatting

All dates displayed in the UI must be formatted using [`date-fns`](https://date-fns.org/) — not native `Date` formatting, not `Intl.DateTimeFormat`, not any other date library.

Dates must be formatted with an ordinal day, abbreviated month, and full year, like this:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

Use `date-fns`'s `format` function with the `do MMM yyyy` pattern:

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy"); // "1st Sep 2025"
```

Do not format dates manually (e.g. string concatenation or manual ordinal-suffix logic) — `date-fns`'s `do` token already produces the correct ordinal suffix (`1st`, `2nd`, `3rd`, `4th`, `11th`, `21st`, etc.).
