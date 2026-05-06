# Resume — Wann Koh Samui

Drop-in context file for picking the project back up in a future Claude Code session.

---

## Snapshot (last session: 2026-05-05)

Site scaffolded end-to-end and verified rendering on `npm run dev`.

- Astro 5 (server output) + React islands + Tailwind v4 + Cloudflare adapter
- Pages: `/en` `/fr` `/th` × `home, menu, booking, contact`
- Booking flow: `BookingForm.tsx` → `POST /api/booking` → Zod → Drizzle → D1 → Meta WhatsApp Cloud API
- WhatsApp recipient hard-wired in `wrangler.toml`: `+66 80 241 2408`
- Map embed + directions deep-link at coords `9.5334591, 100.0427952`
- Behold.so widget placeholder for `@wann.kohsamui` IG feed
- Theme: cozy baroque dark — oxblood + gold + warm-black, Cormorant Garamond italic display + Inter body
- Locale cookie persistence + Accept-Language fallback at `/`
- Honeypot field on booking form
- Asia/Bangkok-aware "today" highlight on hours panel

## Quick-start

```bash
cd /c/Users/user/projects/wann-kohsamui
npm install        # only needed first time
npm run dev        # → http://localhost:4321
```

Verified URLs: `/`, `/en/`, `/en/booking`, `/en/menu`, `/en/contact` (also `/fr`, `/th`).

## Outstanding before go-live

Each one is independent — pick whichever blocks you next.

1. **Cloudflare D1** — required for booking POST to work
   ```bash
   npx wrangler login
   npx wrangler d1 create wann-db
   # paste database_id into wrangler.toml
   npm run db:generate
   npm run db:apply:local
   ```

2. **Meta WhatsApp Cloud API** — required for owner notification (free tier 1000 conv/mo)
   - https://developers.facebook.com/ → app → WhatsApp product → API Setup
   - Capture: `META_WA_TOKEN` (permanent system-user token), `META_WA_PHONE_ID`
   - Add `+66 80 241 2408` as a tested recipient until business is verified
   - Set both in Cloudflare Pages → Settings → Environment variables (production + preview)

3. **Behold.so feed** — for live IG section
   - Sign up free, connect `@wann.kohsamui`, copy feed ID
   - Set `PUBLIC_BEHOLD_FEED_ID` (env, public — safe to commit if you want a default)

4. **GitHub + Cloudflare Pages**
   - `git init && gh repo create wann-kohsamui --private --source=. --push`
   - Cloudflare dashboard → Pages → connect repo → build cmd `npm run build` → output `dist`
   - First deploy goes to `wann.pages.dev`; custom domain TBD

5. **Real content** — placeholders to swap when client provides
   - Logo / favicon (currently a gold "W" SVG)
   - Hero photography (currently pure CSS gradient)
   - Menu page is a "coming soon" panel — needs real menu content
   - About copy in `src/i18n/{en,fr,th}.json` is generic — confirm with client

## Parked / open decisions

- **Menu**: structured data (dish + price + dietary tags) vs. PDF embed vs. plain rich text — not decided
- **Photo gallery page**: not built; can reuse `GalleryGrid` pattern from global standards if needed
- **Guest confirmation email**: explicitly out of scope (owner-only WhatsApp). Revisit if domain + Resend get added later.
- **Opening hours edge cases**: no holiday/closure override. Add a `closures` table in D1 if needed.

## Files worth knowing

| File | Purpose |
|---|---|
| `CLAUDE.md` | Client-specific overrides (read this every session) |
| `README.md` | Setup + architecture |
| `wrangler.toml` | Cloudflare bindings, public vars (`WHATSAPP_TO`, etc.) |
| `src/styles/global.css` | All theme tokens + component classes (baroque dark) |
| `src/lib/whatsapp.ts` | Meta Cloud API sender — swap providers here if needed |
| `src/lib/validations/booking.ts` | Zod schema (single source of truth for booking shape) |
| `src/db/schema.ts` | D1 tables (only `bookings` so far) |
| `src/i18n/{en,fr,th}.json` | All copy — never hardcode strings in components |

## Suggested resume prompt

Paste this at the start of a new session in the project directory:

> Resuming work on the Wann Koh Samui restaurant site. Read `CLAUDE.md` and `RESUME.md` for full context. Current state: scaffold complete, dev server verified rendering. Next priorities are listed under "Outstanding before go-live" in `RESUME.md` — ask me which one I want to tackle today before starting.
