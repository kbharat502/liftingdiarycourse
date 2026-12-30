# Data Fetching Standards

This document defines the data-fetching rules for this project. These rules are not optional — follow them exactly.

## 1. All data fetching happens in Server Components

**ALL data fetching within this app MUST be done via Server Components. This is incredibly important.**

- Data must NOT be fetched via Route Handlers (`app/api/**/route.ts`).
- Data must NOT be fetched via Client Components (no `fetch`, no data-fetching hooks, no client-side data libraries).
- Data must NOT be fetched via any other mechanism (Server Actions used purely for reads, middleware, etc.).
- The ONLY sanctioned place to fetch data is a Server Component.
- If a Client Component needs data, the data must be fetched in a Server Component ancestor and passed down as props (or streamed via `Suspense`) — the Client Component itself never fetches.
- Route Handlers may exist for things that are not data fetching for the app's own UI (e.g. webhooks from third parties), but they must not be used as the app's data layer.

## 2. Database access goes through `/data` helper functions

- All database queries MUST be performed via helper functions defined in the `/data` directory.
- Server Components call these helper functions — they must NOT query the database directly themselves.
- These helper functions MUST use [Drizzle ORM](https://orm.drizzle.team) to perform the query.
- **DO NOT USE RAW SQL.** No `sql` template tag escape hatches, no raw query strings, no raw driver calls — use Drizzle's query builder/API exclusively.

## 3. Users can only ever access their own data

**It is incredibly important that a logged-in user can ONLY access their own data. They must NOT be able to access any other user's data.**

- Every helper function in `/data` that reads or writes user-owned data MUST scope the query to the current authenticated user (e.g. filtering by the user's id derived from the session).
- Never accept a user id, or any other ownership-determining identifier, from client input (query params, form fields, request bodies) and trust it as the scope for a query. Always derive the owning user from the authenticated session on the server.
- There are no exceptions to this rule for convenience, debugging, or "admin" shortcuts unless an explicit, reviewed authorization check is in place.
