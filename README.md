# Varta — Multilingual Public Notice & Document Intelligence Assistant

**VIBE-A-THON 2026 · Problem Statement 06 · Round 1 (Core Frontend, 25%)**

Varta helps citizens, students, and anyone more comfortable in a regional language understand
public notices written in complex or unfamiliar language. Paste a notice, pick your language,
and get a simple explanation.

## Vibe Log

- **Selected PS:** PS 06 — Multilingual Public Notice & Document Intelligence Assistant
- **Round 1 core module:** "Explain This Notice" — paste a notice → choose a language → request a plain-language explanation
- **AI tools used:** Bolt (AI pair-programmer for scaffolding the React + Vite + Tailwind frontend)
- **Key prompts:** "Build a single-page notice assistant with input, language selector, validation, loading/error/empty states, and a clearly marked AI-pending result — no fake AI output"
- **Architecture:** React (functional components + hooks) → `NoticeAssistantPage` orchestrates state → `services/explainService.ts` is the single integration point for the future AI backend. No database, no auth, no fake responses.

## File structure

```
index.html                      Page shell, fonts, favicon, title
tailwind.config.js              Color palette (navy / teal / surface) + fonts
src/
  main.tsx                      React entry point
  App.tsx                       Renders the single page
  index.css                     Tailwind layers + reusable .btn-primary / .card classes
  config/languages.ts           Language list (add Hindi, Marathi, etc. here)
  types/explain.ts              Shared types for the explain flow
  services/explainService.ts    AI Action Trigger integration point (currently a placeholder)
  pages/NoticeAssistantPage.tsx Main page: state, validation, orchestration
  components/
    Header.tsx                  Sticky header + mobile menu
    Intro.tsx                   Hero / introduction
    NoticeInput.tsx             Notice textarea, character count, sample notice
    LanguageSelector.tsx        Output language dropdown
    ExplainButton.tsx           Primary action button
    ResetButton.tsx             Clear & start over
    ValidationMessage.tsx       Inline validation errors
    ResultCard.tsx              Empty / loading / AI-pending / error result states
    HowItWorks.tsx              3-step "how it works" section
```

## Run locally

```bash
npm install            # install dependencies
cp .env.example .env   # then paste your real key into GEMINI_API_KEY
npm run dev            # starts Vite + the local API server together
```

`npm run dev` runs two things: the Vite frontend (with HMR) and a small local
server that handles `/api/explain-notice` using the key from your `.env` file.
Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build   # outputs static site to dist/
npm run preview # preview the production build locally
```

Deploy to Vercel (framework preset: Vite, build command `npm run build`, output
directory `dist`). Vercel automatically turns `api/explain-notice.ts` into a
serverless function at the `/api/explain-notice` route.

## Configuring GEMINI_API_KEY

- Get a key at https://aistudio.google.com/apikey
- Locally: put it in `.env` as `GEMINI_API_KEY=...` (never commit `.env`).
- Vercel: Project Settings → Environment Variables → add `GEMINI_API_KEY`,
  then redeploy so the new variable is picked up.

The key is only ever read on the server (`process.env.GEMINI_API_KEY`) and is
never bundled into frontend code.

## How the AI action works

1. The button calls `requestExplanation` in `src/services/explainService.ts`,
   which POSTs `{ noticeText, languageCode }` to `/api/explain-notice`.
2. `api/explain-notice.ts` validates the input, builds a strict prompt, and
   calls Google's Gemini API (model: `gemini-flash-latest`) with the key from
   the server-side environment variable.
3. The generated explanation is returned to the frontend and shown in the
   existing result card. Errors surface as friendly, retryable messages.

No fake AI responses are used anywhere — the result card only ever shows what
the Gemini API actually returned.
