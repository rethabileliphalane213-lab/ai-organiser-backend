# Project memory

## Product intent & audience

- Project includes a backend that answers AI requests via Google Gemini (`@google/genai` recently installed), with a `routes/ai` route file intended to host AI endpoints.
- Server files use Express + CORS; audience/purpose beyond that not yet established.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- No frontend design context inferred yet.

## Decisions, constraints & rationale

- `@google/genai` is installed and saved as a dependency (server-side Gemini integration chosen).
- Express and CORS are used in server files but were missing from dependencies — project can't start as-is until added.
- CORS setup has a typo (`process.env` referenced without a variable name) that would break startup.
- Proposed next step (not yet executed): add missing packages, fix CORS typo, and wire the Gemini client into `routes/ai`.

## Open questions & assumptions

- Where is the Gemini API key managed? Assume environment variable via secret storage — no keys should live in code or memory.
- Are the AI endpoints server-only (proxying Gemini) vs. client-side calls? Current direction implies server-side.
- Frontend stack, product purpose, and target audience remain unknown.
- Confirm whether to proceed with fixing Express/CORS deps and the CORS typo.