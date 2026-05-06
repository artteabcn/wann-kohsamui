# Resume — Wann Koh Samui

Drop-in context file for picking the project back up in a future Claude Code session.

---

## Snapshot (2026-05-06)

Site is **deployed to Cloudflare Pages** (CI from `main` on github.com/artteabcn/wann-kohsamui).
Local dev verified end-to-end across `/en`, `/fr`, `/th`. All six pages render. Booking form
posts to `/api/booking`, hits live D1, attempts Meta WhatsApp (will fail silently until token
is set — booking still saves). Lightbox, language selector, hover states all working.

### Stack confirmed
- Astro 5 (server output) + React islands + Tailwind v4 (`@theme` tokens) + `@astrojs/cloudflare`
- Drizzle ORM → Cloudflare D1 (`wann-db`, id `029ebd20-d0eb-4519-959c-ebf671cd2d2b`, APAC region)
- Meta WhatsApp Cloud API for owner notifications (token + phone ID still pending)
- Behold.so widget for IG feed (feed ID still pending)
- React 19 SSR aliased to `react-dom/server.edge` for Workers (no `MessageChannel`)

### Design system
- Cozy baroque dark — oxblood + warm gold + **EB Garamond** body + **Cormorant Garamond** italic display
- Hero: candlelight radial glows + animated flicker, 4 corner ornaments, faint baroque arch glyph,
  live "Open tonight · Service until midnight" / "Closed today · See you tomorrow" pill (Asia/Bangkok),
  dual CTAs (Reserve / View hours), bottom scroll cue
- Asymmetric About: sticky pullquote on left col-span-5, body on right col-span-6 with vertical gold rule
- Mid-page **ReservationStrip**: full-bleed oxblood band reusing `reservation.line` copy
- Footer: 3-col quick contact (address+directions / hours+reserve / WhatsApp+IG) above the wordmark
- Motion: staggered hero fade-in, candle flicker, pulse dot — all gated by `prefers-reduced-motion`

### Menu page
- Six jpegs in `public/menu1-6.jpeg` (the actual restaurant menu — cream/parchment with ornate corners)
- 2-col on desktop, 1-col on mobile, each card with roman numeral chapter mark (I — VI)
- **Lightbox**: native `<dialog>` (free focus trap + ESC), prev/next arrows, ←/→ keys, touch swipe
  (50px threshold), backdrop click closes, body-scroll locked while open, frame matches grid styling,
  caption shows numeral + "n / 6", `prefers-reduced-motion` respected

### Infrastructure live
| | Status |
|---|---|
| GitHub repo `artteabcn/wann-kohsamui` | ✅ pushed, 4 commits |
| Cloudflare D1 `wann-db` | ✅ provisioned, migration `0000_robust_spirit.sql` applied |
| Cloudflare Pages project | ✅ connected, auto-deploys on push to `main` |
| First deploy | ⚠️ failed on `MessageChannel is not defined` at Function publish |
| Fix shipped (`e628bd3`) | ✅ `react-dom/server.edge` alias in `astro.config.mjs` |
| Re-deploy verification | ⏳ awaiting (check Deployments tab) |

## Quick-start

```bash
cd /c/Users/user/projects/wann-kohsamui
npm install        # only first time
npm run dev        # → http://localhost:4321
```

## Outstanding before launch

1. **Verify Cloudflare deploy is green** after the `e628bd3` push. If still failing on
   MessageChannel, manually set `nodejs_compat` flag in CF dashboard:
   *Settings → Functions → Compatibility flags* (both Production and Preview).

2. **Set environment variables in Cloudflare Pages dashboard** (Settings → Environment variables),
   for both Production AND Preview:
   - Plain: `NODE_VERSION=20`, `WHATSAPP_TO=+66802412408`, `RESTAURANT_NAME=Wann`, `RESTAURANT_TIMEZONE=Asia/Bangkok`
   - **Encrypted secrets**: `META_WA_TOKEN`, `META_WA_PHONE_ID` (once Meta app is registered)
   - Plain (when ready): `PUBLIC_BEHOLD_FEED_ID`

3. **Bind D1 in CF dashboard** — Settings → Functions → D1 database bindings →
   variable name `DB`, database `wann-db`. Triggers a redeploy.

4. **Behold.so feed** — sign up at behold.so, connect @wann.kohsamui, configure widget
   (3-col grid, square aspect, transparent bg, caption color `#c2b18b`, link color `#d8b562`),
   copy the `feed-id`, paste into `PUBLIC_BEHOLD_FEED_ID`.

5. **Meta WhatsApp Cloud API** — register app at developers.facebook.com → WhatsApp product →
   API Setup. Capture `META_WA_TOKEN` (permanent system-user token) + `META_WA_PHONE_ID`.
   Add `+66 80 241 2408` as tested recipient until business is verified.

6. **Real content** — logo / favicon (currently a gold "W" SVG), hero photography (currently
   pure CSS gradient — works but a candlelit room photo would lift it further), about copy
   client review.

7. **Custom domain** — currently on `wann.pages.dev`; client domain TBD.

## Parked / open decisions

- **Photo gallery page** — not built; can reuse `GalleryGrid` from global standards if needed.
- **Guest confirmation email** — explicitly out of scope (owner-only WhatsApp).
- **Holiday closures** — no override mechanism; add a `closures` D1 table if needed.
- **Structured menu data** — currently static jpegs (live now). Could later move to a Drizzle
  schema with categories/dishes/prices for filterability + multi-language menus.

## Files worth knowing

| File | Purpose |
|---|---|
| `CLAUDE.md` | Client-specific overrides (read every session) |
| `README.md` | Setup + architecture |
| `wrangler.toml` | CF bindings, public vars, D1 link (database_id is live) |
| `astro.config.mjs` | Astro + adapter + Vite — includes `react-dom/server.edge` alias |
| `src/styles/global.css` | All theme tokens + component classes (baroque dark) |
| `src/lib/whatsapp.ts` | Meta Cloud API sender — swap providers here if needed |
| `src/lib/validations/booking.ts` | Zod schema (single source of truth for booking shape) |
| `src/db/schema.ts` | D1 tables (only `bookings` so far) |
| `src/i18n/{en,fr,th}.json` | All copy — never hardcode strings in components |
| `src/pages/[locale]/menu.astro` | Menu grid + lightbox |
| `src/components/HeroSection.astro` | Cinematic candlelit hero |
| `src/components/ReservationStrip.astro` | Mid-page CTA band |
| `migrations/` | Drizzle-generated D1 SQL (committed) |

## Suggested resume prompt

Paste at the start of a new session in this directory:

> Resuming Wann Koh Samui restaurant site. Read `CLAUDE.md` and `RESUME.md` for full context.
> Site is deployed on Cloudflare Pages (auto-deploys from `main` on github.com/artteabcn/wann-kohsamui).
> D1 is live; Meta WhatsApp + Behold env vars still pending. Outstanding work is the numbered
> list under "Outstanding before launch" in `RESUME.md` — ask me which item I want to tackle
> today before starting.
