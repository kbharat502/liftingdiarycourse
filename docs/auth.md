# Auth Standards

This document defines the authentication rules for this project. These rules are not optional — follow them exactly.

## 1. Clerk is the only authentication system

**This app uses [Clerk](https://clerk.com) (`@clerk/nextjs`) for ALL authentication. Do not introduce any other auth library, hand-rolled session/JWT logic, or custom login flow.**

- `ClerkProvider` wraps the app in `src/app/layout.tsx` — do not duplicate it elsewhere or remove it.
- `src/proxy.ts` exports `clerkMiddleware()` and its `matcher` config — route protection goes through this middleware, not ad-hoc checks in individual routes.
- Sign-in and sign-up pages live at `src/app/sign-in/[[...sign-in]]/page.tsx` and `src/app/sign-up/[[...sign-up]]/page.tsx`, rendering Clerk's `<SignIn />` / `<SignUp />` components. Do not build custom sign-in/sign-up forms.

## 2. Getting the current user on the server

- In Server Components and `/data` helper functions, get the current user via `auth()` from `@clerk/nextjs/server`:

  ```ts
  import { auth } from "@clerk/nextjs/server";

  const { userId } = await auth();
  ```

- As covered in `docs/data-fetching.md`, every `/data` helper that reads or writes user-owned data must derive `userId` from `auth()` itself and scope the query to it. Never pass a user id into a `/data` helper from a caller.
- If `userId` is `null`, the user is signed out — handle that case explicitly (e.g. return an empty result, or redirect) rather than letting a query run with a missing/undefined scope.

## 3. Rendering auth-conditional UI

- Use Clerk's `<Show when="signed-in">` / `<Show when="signed-out">` (see `src/components/account-button.tsx`) to conditionally render UI based on auth state — do not write custom `if (userId)` branching in components for this when a `<Show>` equivalent exists.
- Use Clerk's own components (`<UserButton />`, `<SignInButton />`, `<SignOutButton />`, etc.) for account UI. Do not hand-build sign-in/sign-out buttons or user menus — compose them from shadcn/ui primitives only when Clerk has no built-in component for the need (see `docs/ui.md`).

## 4. Protecting Server Actions

- Every Server Action (see `docs/data-mutations.md`) that mutates user-owned data must call `auth()` and check `userId` before calling any `/data` helper — do not rely solely on the `/data` layer to enforce this.
- If `userId` is `null`, the action must not proceed.

## 5. No client-side trust of identity

- Never accept a user id, email, or any other identity field from client input (form fields, query params, request bodies) and trust it to identify the current user. The authenticated user always comes from `auth()` on the server.
