# Project memory

## Product intent & audience

- Task/organiser app. Model shift: `Organiser` now stores raw captured text (`originalText`) plus a generated `summary` (only `id`, `originalText`, `summary`, `createdAt` remain; the six old fields — task, priority, owner, project, dueDate, status — were removed while the table was empty).
- New `ActionItem` table (description, owner, dueDate, priority, completed) linked to `Organiser` with cascade delete — suggests an intent-capture → AI-extracted action items flow.
- Backend also answers AI requests via Google Gemini (`@google/genai`), with `routes/ai` intended to host AI endpoints, likely to generate summaries/action items from `originalText`.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- Prisma 8 is the ORM; no `migrate dev` — multi-step flow (generate migration, then apply) with required capability declarations/header. The user's hand-edited schema was missing the Prisma 8 header/capabilities block; it was added for them.
- Latest migration (Organiser restructure + ActionItem) was applied directly in Supabase because `.env` still points at an unreachable local Postgres; migration SQL is saved in the `migrations` folder.
- Database is Supabase (Postgres). RLS is enabled with open read/write policies — temporary; tighten before production.
- App code and `.env` still reference the localhost connection string, so the app cannot see the applied schema until it points at Supabase.
- Express + CORS server; both missing from dependencies — install before running. CORS setup has a typo (`process.env` referenced without a variable name) that breaks startup.
- Gemini client to be wired into `routes/ai` as server-side proxying of AI requests.

## Open questions & assumptions

- Supabase connection string still not set in `.env` — needed to confirm reads/writes end-to-end through the app.
- When to tighten Supabase RLS beyond open policies, and how app auth is expected to interact with RLS.
- Gemini API key management: assume environment variable via secret storage — no keys in code or memory.
- Confirm Express/CORS dependency install and the CORS typo fix.
- Frontend stack, product purpose, and target audience remain unknown.