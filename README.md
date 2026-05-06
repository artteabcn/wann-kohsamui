# Wann · Koh Samui

Restaurant site for Wann — Astro + Tailwind v4 + Cloudflare Pages, Drizzle/D1 for bookings, WhatsApp notifications via Meta Cloud API, Behold.so for the Instagram feed.

## Quick start

```bash
npm install
cp .env.example .env.local       # paste your Meta WhatsApp + Behold values
npm run dev
```

Visit http://localhost:4321 — root redirects to `/en` (or your cookie/Accept-Language preference).

## One-time Cloudflare D1 setup

```bash
npx wrangler login
npx wrangler d1 create wann-db
# copy the printed database_id into wrangler.toml under [[d1_databases]]
npm run db:generate
npm run db:apply:local           # applies migrations to the local .wrangler dev DB
npm run db:apply:remote          # applies to the deployed D1 instance
```

## Meta WhatsApp Cloud API setup (free tier)

1. Go to https://developers.facebook.com/ → create an app → add the **WhatsApp** product.
2. In **API Setup**, note the **Phone number ID** (`META_WA_PHONE_ID`).
3. Generate a **permanent system-user access token** (`META_WA_TOKEN`).
4. Add `+66 80 241 2408` as a tested recipient until your business is verified.
5. Set both as secrets in Cloudflare Pages → Project → Settings → Environment variables.

> Bookings still save to D1 even if WhatsApp fails — failures are logged in the `whatsapp_status` column for debugging.

## Behold.so Instagram feed

1. Sign up at https://behold.so (free tier).
2. Connect Instagram and select `@wann.kohsamui`.
3. Copy the feed ID into `PUBLIC_BEHOLD_FEED_ID`.

## Deploying

Pushing to `main` auto-deploys via Cloudflare Pages → GitHub integration.
PRs get a preview URL — share with the client for approval.

```bash
npm run build       # local build
npm run deploy      # build + push to Cloudflare Pages manually
```

## Structure

```
src/
├── pages/
│   ├── index.astro            ← root: locale redirect
│   ├── [locale]/              ← /en, /fr, /th
│   └── api/booking.ts         ← POST → Zod → D1 → WhatsApp
├── components/
│   ├── ui/                    ← (reserved for shadcn primitives if added)
│   └── *.astro / *.tsx
├── db/schema.ts               ← Drizzle (bookings table)
├── lib/
│   ├── db/                    ← all queries
│   ├── validations/           ← all Zod schemas
│   ├── whatsapp.ts            ← Meta Cloud API sender
│   └── utils.ts
├── i18n/                      ← en/fr/th + useTranslations()
├── layouts/BaseLayout.astro
└── styles/global.css          ← Tailwind v4 + baroque-dark @theme
```

See `CLAUDE.md` for client-specific notes and design intent.
