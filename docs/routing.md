# Routing Standards

This document defines the routing rules for this project. These rules are not optional — follow them exactly.

## 1. All app routes live under `/dashboard`

**Every feature route in this app MUST be nested under `/dashboard`.** `/dashboard` and its sub-routes are the app itself; nothing outside that tree is a feature page.

- New pages go under `src/app/dashboard/...` (e.g. `src/app/dashboard/workout/new/page.tsx`, `src/app/dashboard/workout/[workoutId]/page.tsx`). Do not add feature routes as top-level siblings of `dashboard/` in `src/app/`.
- The only routes allowed outside `/dashboard` are the public marketing/landing page (`src/app/page.tsx`) and Clerk's sign-in/sign-up pages (`src/app/sign-in/[[...sign-in]]/page.tsx`, `src/app/sign-up/[[...sign-up]]/page.tsx`), as covered in `docs/auth.md`.
- Route Handlers under `app/api/**/route.ts` are not feature routes and are not subject to this rule (see `docs/data-fetching.md` for why they shouldn't be used as the data layer anyway).

## 2. `/dashboard` and everything under it requires a signed-in user

**Every route under `/dashboard` MUST be inaccessible to signed-out users.** There is no "partially public" page inside `/dashboard`.

- Protection is enforced for the whole subtree by matching the `/dashboard` prefix, not route-by-route. Adding a new page under `/dashboard` must not require adding new protection logic anywhere — if it does, the matcher is wrong.
- Do not gate access with a check inside a Server Component (e.g. `if (!userId) redirect(...)`) or a layout. That duplicates what the middleware already does and is a sign the route shouldn't need its own check.

## 3. Route protection goes through Next.js middleware, not ad-hoc checks

**Enforce `/dashboard` protection in `src/proxy.ts` using Clerk's middleware, per `docs/auth.md`.**

- `src/proxy.ts` exports `clerkMiddleware()`; protection for `/dashboard` must be expressed there using `createRouteMatcher(["/dashboard(.*)"])` with `auth.protect()` inside the middleware callback — not by checking `userId` in a page, layout, or Server Action instead.
- The middleware's `config.matcher` must continue to include `/dashboard` and everything under it; do not narrow the matcher in a way that lets a `/dashboard` sub-route skip the middleware.
- A Server Component or Server Action may still call `auth()` to read the current user for data scoping (see `docs/data-fetching.md` and `docs/data-mutations.md`) — that is identity lookup, not route protection, and does not replace the middleware check.
- Never implement redirect-based or cookie-based auth gating by hand. If Clerk's middleware doesn't support a needed case, that's a reason to revisit the approach, not to bypass the middleware.
