# Data Mutations Standards

This document defines the data-mutation rules for this project. These rules are not optional — follow them exactly.

## 1. Database writes go through `/data` helper functions

- All database mutations (inserts, updates, deletes) MUST be performed via helper functions defined in the `src/data` directory.
- These helper functions MUST use [Drizzle ORM](https://orm.drizzle.team) to perform the mutation.
- **DO NOT USE RAW SQL.** No `sql` template tag escape hatches, no raw query strings, no raw driver calls — use Drizzle's query builder/API exclusively.
- Callers (Server Actions) must NOT mutate the database directly themselves — they call the `/data` helper functions.

## 2. Mutations are triggered via Server Actions in colocated `actions.ts` files

- ALL data mutations MUST be performed via [Server Actions](https://react.dev/reference/rsc/server-actions) (the `"use server"` directive).
- Server Actions MUST live in a colocated file named `actions.ts` (e.g. `app/workouts/actions.ts` for the `app/workouts` route).
- Do not define Server Actions inline inside Server/Client Components, and do not scatter them across arbitrarily named files.

## 3. Server Action parameters must be typed — never `FormData`

- Every Server Action MUST declare explicitly typed parameters (plain arguments, not a `FormData` object).
- Server Actions must NOT accept a `FormData` parameter. Forms that call a Server Action must pass individual typed arguments (e.g. via a client-side handler that extracts form values and calls the action), not rely on the native `<form action={...}>` → `FormData` pattern.

## 4. All Server Action arguments must be validated with Zod

- Every Server Action MUST validate its incoming arguments using [Zod](https://zod.dev) before using them.
- Define a Zod schema for each action's parameters and parse (not just type-check) the arguments at the top of the action before any database helper is called.
- If validation fails, the action must not proceed to call any `/data` helper function.

## 5. Do not call `redirect()` inside Server Actions

- Server Actions must NOT call Next.js's `redirect()` function.
- After the client's call to a Server Action resolves (successfully), perform the redirect client-side instead (e.g. via `useRouter().push(...)` from `next/navigation` in the calling Client Component).
