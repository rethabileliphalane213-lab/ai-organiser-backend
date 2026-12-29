# Project memory

## Product intent & audience

- Task/organiser app. `Organiser` stores raw captured text (`originalText`) plus a generated `summary` (fields: `id`, `originalText`, `summary`, `createdAt`).
- `ActionItem` table linked to `Organiser` with cascade delete — supports an intent-capture → AI-extracted action items flow. Current fields: `id`, `task` (renamed from `description`), `owner`, `dueDate` (text, so fuzzy values like "next Friday" are allowed), `priority`, `project` (optional), `status` (required). `completed` was dropped.
- Backend answers AI requests via Google Gemini (`@google/genai`); `routes/ai` intended to host AI endpoints, likely generating summaries/action items from `originalText`.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- Prisma 8 is the ORM; no `migrate dev` — multi-step flow (generate migration, then apply) with required capability declarations/header. Hand-edited schema must include the Prisma 8 header/capabilities block.
- Database is Supabase (Postgres); migrations are applied directly in Supabase because `.env` points at an unreachable local Postgres. Migration SQL is saved in the `migrations` folder.
- RLS is enabled with open read/write policies — temporary; tighten before production.
- App code and `.env` still reference the localhost connection string, so the app cannot see the applied schema until it points at Supabase.
- Express + CORS server; both missing from dependencies — install before running. CORS setup has a typo (`process.env` referenced without a variable name) that breaks startup.
- Gemini client to be wired into `routes/ai` as server-side proxying of AI requests.
- Schema changes are safe when tables are empty; user has iterated on schema multiple times, so re-verify current fields before assuming.

## Open questions & assumptions

- Supabase connection string still not set in `.env` — needed to confirm reads/writes end-to-end through the app.
- When to tighten Supabase RLS beyond open policies, and how app auth is expected to interact with RLS.
- Gemini API key management: assume environment variable via secret storage — no keys in code or memory.
- Confirm Express/CORS dependency install and the CORS typo fix.
- Frontend stack, product purpose, and target audience remain unknown.