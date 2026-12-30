# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Docs-first requirement

Before generating or modifying any code, ALWAYS check the `/docs` directory first for a file relevant to the area being touched (e.g. UI/styling work → `docs/ui.md`). Read the relevant doc and follow its guidance before writing code. If no relevant doc exists, proceed as usual.

Current docs under `/docs`:

- `docs/ui.md` — UI coding standards (shadcn/ui usage, date formatting).
- `docs/data-fetching.md` — data-fetching standards (Server Components only, Drizzle helpers in `/data`, per-user data scoping).
- `docs/data-mutations.md` — data-mutation standards (Drizzle helpers in `/data`, Server Actions in colocated `actions.ts`, typed params, Zod validation).
- `docs/auth.md` — auth standards (Clerk-only authentication, `auth()` on the server, auth-conditional UI, protecting Server Actions).
- `docs/server-components.md` — Server Component standards (awaiting `params`/`searchParams` Promises, validating route params).
- `docs/routing.md` — routing standards (all app routes under `/dashboard`, `/dashboard` protected by Clerk middleware in `src/proxy.ts`).

Whenever a new file is added to `/docs`, add it to the list above in the same commit/change.

## Project state

This is a fresh Next.js project (App Router), currently just the `create-next-app` scaffold with no custom features built yet. Expect to establish most architecture and conventions as the project grows.

## Commands

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build (Turbopack)
- `npm run start` — run the production build
- `npm run lint` — run ESLint

There is no test runner configured yet.

## Architecture

- Next.js 16 App Router, React 19, TypeScript (strict mode).
- Source lives under `src/app/`; the `@/*` path alias maps to `src/*` (see `tsconfig.json`).
- Styling via Tailwind CSS 4, loaded through the Turbopack CSS loader (`@tailwindcss/turbopack`) configured in `next.config.ts`, not a standard PostCSS pipeline.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching` — experimental Next.js features affecting caching/prefetch behavior.
- ESLint config (`eslint.config.mjs`) uses the flat-config format, extending `eslint-config-next`'s core-web-vitals and typescript rule sets.
