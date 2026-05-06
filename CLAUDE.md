# Wann · Koh Samui — Project Notes

Extends the global `~/.claude/CLAUDE.md`. Only client-specific overrides live here.

## Client
- **Name**: Wann
- **Type**: Restaurant (evening service only)
- **Location**: Ban Chaweng, main road, Tambon Bo Put, Surat Thani 84320, Thailand
- **Coordinates**: 9.5334591, 100.0427952
- **Instagram**: @wann.kohsamui
- **Owner WhatsApp**: +66 80 241 2408 (recipient of every booking notification)

## Hours
- Tue–Sun **18:00 – 00:00**
- Mon **closed**
- Timezone: `Asia/Bangkok`

## Locales
- Default: `en`
- Also: `fr`, `th`
- Always update all three locale files together — never leave one stale.

## Brand & Aesthetic
**Cozy baroque, dark elegant.** Theme tokens in `src/styles/global.css`.
- Background: deep warm-black with oxblood radial glow
- Accents: oxblood + warm gold; thin gold rules + small ornament glyph
- Display font: Cormorant Garamond (italic for headlines)
- Body font: Inter, light weights
- Photography direction: candlelit, low-key, warm tones — no bright/clinical shots

## Integrations
- **Booking notifications**: Meta WhatsApp Cloud API → owner's WhatsApp.
  Secrets: `META_WA_TOKEN`, `META_WA_PHONE_ID` (Cloudflare Pages dashboard).
- **Instagram feed**: Behold.so widget. Public env: `PUBLIC_BEHOLD_FEED_ID`.
- **No Resend / no guest email** for now — owner-only WhatsApp.

## Domain
Currently `wann.pages.dev` (Cloudflare default). Custom domain TBD.

## Out of scope (for now)
- Online ordering / payments
- Guest confirmation emails
- Multi-restaurant menus / wine list pages
