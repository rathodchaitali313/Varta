# Project memory

## Product intent & audience

- **Varta** — multilingual public notice & document intelligence assistant (VIBE-A-THON 2026, PS 06, Round 1, 25%).
- Single core module: "Explain Notice" — paste a public notice → pick language (English/Hindi/Marathi) → AI generates a simple explanation in that language.
- Target users (inferred): citizens, students receiving official/exam notices, users preferring their own language.
- The AI Action Trigger is now **fully implemented end-to-end** (real Gemini calls, no stubs). Round 1 deployment to Vercel + GitHub + README Vibe Log is user-side.

## Brand personality & voice

- Public-service, trustworthy, document-focused; professional and minimal.
- Honest labeling persists: real AI output only, friendly user-facing errors, no fake/sample explanations.

## Visual design & UX direction

- Palette: deep navy/dark teal primary, teal/blue accent, soft off-white background, neutral grey secondary text. Limited colors, no excess gradients/animations.
- Rounded cards, subtle borders, consistent spacing, clear hierarchy; mobile-first responsive (compact header, full-width controls; desktop centered input/result cards).
- Existing components reused unchanged: sticky header, notice input with live character counter, language dropdown, Explain + Clear buttons, result card with empty/loading/error states, "How it works" section. Explicitly not redesigned.
- Interactions while processing: loading indicator, disabled button, duplicate-request prevention; errors allow retry. Icons via lucide-react.

## Decisions, constraints & rationale

- Stack: React + Vite + **TypeScript** + Tailwind; Vercel-compatible serverless backend.
- **Backend**: `api/explain-notice.ts` (Vercel function). Validates request (empty, whitespace-only, >5,000-char limit, unsupported language, malformed JSON), calls Gemini, returns explanation or friendly error. Backend error details never sent to frontend; API key never logged.
- **Model**: `gemini-flash-latest` — chosen because `gemini-2.5-flash` may be restricted for new projects; the alias is current, non-deprecated, and tracks newest stable Flash.
- **Prompt constraints**: preserve dates/deadlines/amounts/names exactly; simplify wording; never invent info; state unclear/missing info explicitly; answer fully in selected language.
- **Key security**: `GEMINI_API_KEY` server-side env var only; no `VITE_` prefix; `.env.example` added with variable name, no secret.
- **Local dev**: `npm run dev` starts site + local API server together (core logic is a plain shared function used by both Vercel handler and dev server — adapter approach was abandoned after debugging). Vite dev proxy + Vercel routing config added.
- Frontend service layer calls `/api/explain-notice`; old "AI integration pending" stub removed; all failure paths tested live (empty, whitespace, invalid language, malformed request, unreachable AI).
- Restrictions honored: no auth, no database, no chatbot, no PDF/OCR, no history, no extra AI actions (no translation/summarization buttons), no extra pages.
- Build verified: typecheck, lint, prod build all pass.

## Open questions & assumptions

- **Real end-to-end AI call unverified** — requires the user's actual `GEMINI_API_KEY` (dev didn't have one); request format follows Google's current docs, expected to work once key is set.
- Vercel deployment, `GEMINI_API_KEY` env var configuration, and GitHub push are user-side steps, not yet confirmed done.
- Exact PS 06 module originally unconfirmed, but the user has now explicitly mandated "Explain Notice" — treat as locked for Round 1.
- Whether the team requires plain JS over TS was flagged earlier; user has since proceeded with TypeScript — assume TS is fine.
- Character limit set at 5,000 — chosen unilaterally; adjust if the team requires more.