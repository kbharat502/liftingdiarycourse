# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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
