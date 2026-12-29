# Project memory

## Product intent & audience

- Task/organiser app: an `Organiser` table stores tasks with summary, task, priority, owner, project, dueDate, status, createdAt, and auto-increment id.
- Backend also answers AI requests via Google Gemini (`@google/genai`), with a `routes/ai` route file intended to host AI endpoints.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- Prisma 8 is the project's ORM; `migrate dev` no longer exists in v8 — the CLI uses a new config format plus a multi-step flow (generate migration, then apply), and schemas require capability declarations. The existing config/schema were converted to the Prisma 8 format, and an `init` migration (creating `Organiser`) was generated and applied.
- Database is Supabase (Postgres). The local Postgres referenced by `.env` (`localhost:5432`) doesn't run in this environment, so the `Organiser` table was created directly in Supabase with row-level security enabled and open read/write policies (intended as temporary — tighten before production).
- App code must point at Supabase rather than localhost; `.env` connection string not yet updated (connection details weren't available in-session).
- Express + CORS server; Express and CORS were missing from dependencies — install them before running. CORS setup has a typo (`process.env` referenced without a variable name) that breaks startup.
- Gemini client to be wired into `routes/ai` as server-side proxying of AI requests.

## Open questions & assumptions

- Where is the Supabase connection string to be set (share or set the database URL), so `.env` can be pointed at Supabase and read/write confirmed end-to-end.
- When should Supabase RLS policies be tightened beyond the current open read/write setup (and how is app auth expected to work with RLS)?
- Where is the Gemini API key managed? Assume environment variable via secret storage — no keys live in code or memory.
- Confirm proceeding with Express/CORS dependency install and the CORS typo fix.
- Frontend stack, product purpose, and target audience remain unknown.