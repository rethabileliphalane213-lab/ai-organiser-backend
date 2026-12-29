# Project memory

## Product intent & audience

- Task/organiser app. `Organiser` stores an AI-generated `summary` (fields: `id`, `summary`, `createdAt` — `originalText` dropped in latest schema change). `ActionItem` links to `Organiser` with cascade delete; fields: `id`, `task`, `owner`, `dueDate` (text, allows fuzzy values like "next Friday"), `priority`, `project` (optional), `status` (required).
- Flow: capture notes → AI produces organised summary + extracted action items.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- Prisma 8 workflow: no `migrate dev` and no generated client. Migrations use a multi-step generate/apply flow (SQL saved in `migrations` folder, hand-edited schema must keep the Prisma 8 capabilities header). Client replaced by contract files in `prisma/`; runtime uses `@prisma/orm-postgres`.
- All data routes must use the new Prisma 8 pattern — a route still on the old generated-client style crashes with `TypeError: ... findMany` at runtime (the GET list route hit exactly this in production and was fixed to match the save route's pattern).
- API responses wrap list results in `data` (user preference for the frontend contract).
- Database: hosted Neon Postgres (credentials only in `.env`/secret storage). DB verified empty after tests.
- Server endpoints: `POST /save`, `GET /save`, `POST /summarise` (AI organisation).
- `/summarise` calls Cloudflare; server has no Cloudflare account/token loaded. A Gemini client file exists as alternative — either add Cloudflare credentials or switch to Gemini. Old root test route removed.
- Express + CORS were missing from dependencies; CORS setup had a `process.env` typo breaking startup — confirm both fixed.
- App deploys on Render — deployed instance runs old code until redeploy; runtime errors there may reflect stale code, not current repo state.
- Project's DB settings file has repeatedly reverted to the dead local database during sessions (multiple occurrences) — watch for something in the user's workflow resetting it; re-verify before testing.
- User iterates on the Prisma schema frequently — re-verify current fields before assuming.
- Earlier Supabase-specific RLS/security notes may not apply on Neon; revisit the security model.

## Open questions & assumptions

- Resolve `/summarise` backend: Cloudflare credentials vs. switching to Gemini (Gemini assumed preferred, key via environment/secret storage only).
- Confirm Express/CORS install and the CORS typo fix.
- Whether Supabase-era security concerns (RLS) transfer to Neon; how auth will work.
- What keeps resetting the settings file to the local DB.
- Frontend stack, product purpose, and target audience remain unknown.