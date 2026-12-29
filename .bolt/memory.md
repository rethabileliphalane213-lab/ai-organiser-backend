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
- Migrations applied via a multi-step generate/apply flow; SQL saved in the `migrations` folder.
- Database: user provided a hosted Neon Postgres connection string (credentials kept only in `.env`/secret storage, not in memory or code). All three saved migrations applied and schema verified there: `Organiser` and `ActionItem` columns match the latest schema, `dueDate` as text.
- Database started empty; no data migrated from prior (also empty) local testing.
- App data routes still use an old-style Prisma setup — pending refresh to the current pattern plus generating the Prisma client before the server can read/write.
- RLS/open-policy notes from the earlier Supabase plan may no longer apply now that the DB is Neon; revisit security model for Neon.
- Express + CORS missing from dependencies — install before running. CORS setup has a typo (`process.env` referenced without a variable name) that breaks startup.
- Gemini client to be wired into `routes/ai` as server-side proxying of AI requests.
- Schema changes are safe when tables are empty; user has iterated on schema multiple times, so re-verify current fields before assuming.

## Open questions & assumptions

- Refresh data routes and generate the Prisma client (offered as next step; not yet confirmed).
- Whether prior Supabase-specific concerns (RLS tightening) transfer to Neon, or how auth will interact with the new DB.
- Gemini API key management: assume environment variable via secret storage — no keys in code or memory.
- Confirm Express/CORS dependency install and the CORS typo fix.
- Frontend stack, product purpose, and target audience remain unknown.