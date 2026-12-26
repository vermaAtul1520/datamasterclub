# Data Master Club

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui. See `info.md` for
the original client brief and `docs/PLAN-2027.md` for the 12-month plan.

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where things are

| To change | Edit |
|---|---|
| Follower counts, links, bio, Instagram posts | `lib/site-config.ts` |
| SQL questions and their tables | `lib/practice.ts` (each question becomes `/practice/<slug>`) |
| Pipeline and system design problems | `lib/scenarios.ts` (also `/practice/<slug>`) |
| Practice areas and their order | `lib/catalog.ts` |
| Search titles and descriptions for each problem (required) | `lib/seo.ts` |
| Privacy page (keep it true to the code) | `app/privacy/page.tsx` |
| Roadmap stages and topics | `lib/roadmap.ts` |
| Colours and type | `app/globals.css` |

SQL runs in the visitor's browser with [sql.js](https://github.com/sql-js/sql.js) 1.17.0 (SQLite, MIT),
stored in `public/sql/` and loaded on the first run. Learner progress is kept in `localStorage`
(`lib/progress.ts`).

The highlighter yellow always means "chosen" or "done". Don't use it as decoration.

## Lead capture

The signup form posts to `app/api/subscribe/route.ts`, which validates the
email and checks a honeypot field, then forwards the name, email, topics and traffic source as JSON
to `LEADS_WEBHOOK_URL` — a Google Apps Script Web App that appends a row to
a Google Sheet. Until that URL is set, the form correctly shows a "not
connected yet" error instead of pretending to succeed.

**To swap the backend later** (e.g. to Supabase, per the Phase 2 roadmap in
`info.md`), only the inside of `app/api/subscribe/route.ts` needs to change —
the frontend, validation, and honeypot logic stay the same.

The post-signup "Join the community" button points at
`NEXT_PUBLIC_COMMUNITY_INVITE_URL` (a WhatsApp group link, most likely) — set
this once a community platform is finalized.

## Deployment

```bash
npx vercel
```

Set `LEADS_WEBHOOK_URL` and `NEXT_PUBLIC_COMMUNITY_INVITE_URL` as environment
variables in the Vercel project settings once they're available.
