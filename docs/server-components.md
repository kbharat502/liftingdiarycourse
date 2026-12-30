# Server Component Standards

This document defines the Server Component rules for this project. These rules are not optional — follow them exactly.

## 1. `params` and `searchParams` are Promises and MUST be awaited

**This is a Next.js 16 project. In Server Components, `params` and `searchParams` are `Promise`s, not plain objects. They MUST be awaited before any of their properties are read.**

- Use the generated `PageProps<"/route/path">` (and `LayoutProps<"/route/path">`) types for a page/layout's props — these already type `params`/`searchParams` as `Promise`s. Do not hand-write a non-Promise shape for them.
- Always `await` `params` (and `searchParams`, when present) before destructuring or indexing into them:

  ```ts
  export default async function Page({
    params,
  }: PageProps<"/dashboard/workout/[workoutId]">) {
    const { workoutId } = await params;
    // ...
  }
  ```

- Do this even when the component delegates to an inner `async` function (e.g. one rendered via `Suspense`) — the `await` must still happen before the value is used, it does not have to happen in the outermost component.
- Never cast, unwrap, or type `params`/`searchParams` as a synchronous object to work around the `await`. Never pass the un-awaited Promise down and destructure it in a Client Component — Client Components cannot `await`, and this is data access that belongs in a Server Component per `docs/data-fetching.md` anyway.
- This applies to every dynamic segment (`[id]`, `[workoutId]`, catch-alls, etc.) and to `searchParams` on any page that reads query parameters.

## 2. Route params feeding `/data` helpers must still be validated

- A value read out of `params` is client-controlled (it comes from the URL) and must be parsed/validated (e.g. `Number(...)` plus an `Number.isInteger` check, or a Zod schema) before being passed to a `/data` helper — never trust it as-is.
- As covered in `docs/data-fetching.md`, the `/data` helper itself still must scope any query by the authenticated user from `auth()`. A validated route param narrows *which* record is requested; it never substitutes for the user-scoping check.
- If a route param doesn't resolve to a record the current user owns, call `notFound()` rather than leaking a different error or rendering partial data.
