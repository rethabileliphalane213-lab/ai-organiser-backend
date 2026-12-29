# Project memory

## Product intent & audience

- Task/organiser app. `Organiser` stores an AI-generated `summary` (fields: `id`, `summary`, `createdAt` — `originalText` was dropped in the latest schema change). `ActionItem` links to `Organiser` with cascade delete; fields: `id`, `task`, `owner`, `dueDate` (text, allows fuzzy values like "next Friday"), `priority`, `project` (optional), `status` (required).
- Flow: capture notes → AI produces organised summary + extracted action items.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- Prisma 8 workflow: no `migrate dev` and no generated client. Migrations use a multi-step generate/apply flow (SQL saved in `migrations` folder, hand-edited schema must keep the Prisma 8 capabilities header). Client is replaced by contract files in `prisma/`; runtime uses `@prisma/orm-postgres` for queries.
- Database: hosted Neon Postgres (credentials only in `.env`/secret storage). Latest migration (dropping `Organiser.originalText`) applied and verified end to end via the app.
- Data routes rebuilt to the Prisma 8 pattern; full round-trip tested (save summary + nested action items, read back with includes) and test rows cleaned up — DB is empty.
- Server endpoints: `POST /save`, `GET /save` (summaries with action items), `POST /summarise` (AI organisation).
- `/summarise` currently calls Cloudflare; server reported no Cloudflare account/token loaded. A Gemini client file exists as an alternative — either add Cloudflare credentials or switch the route to Gemini. The old root test route (Cloudflare ping) was removed.
- Express + CORS were missing from dependencies; CORS setup had a `process.env` typo breaking startup — confirm both are fixed.
- User iterates on the Prisma schema frequently — re-verify current fields before assuming.
- Earlier Supabase-specific RLS/security notes may not apply on Neon; revisit the security model.

## Open questions & assumptions

- Resolve `/summarise` backend: Cloudflare credentials vs. switching to Gemini (Gemini assumed preferred, key via environment/secret storage — never in code or memory).
- Confirm Express/CORS install and the CORS typo fix.
- Whether Supabase-era security concerns (RLS) transfer to Neon; how auth will work.
- Frontend stack, product purpose, and target audience remain unknown.