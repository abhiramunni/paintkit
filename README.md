# PaintKit — How Much Paint Does Your Room Need?

A free, single-file web app that works out exactly how much paint a room needs — wall area, litres, tin sizes, primer, and an honest cost estimate — before you reach the paint shop.

**Live:** https://abhiramunni.github.io/paintkit/

## What it does

- **Room measurer** — length, width, ceiling height, doors (21 sq ft each) and windows (15 sq ft each) are subtracted automatically; optional ceiling.
- **Live tin label** — a sticky estimate card that always shows litres to buy, the cheapest tin mix (1 / 4 / 10 / 20 L tins), primer, paint cost, painter labour and the estimated total.
- **Colour wall** — 12 warm, livable shades; tapping one repaints an SVG room preview instantly, with an accent-wall mode (colour on one wall, ivory elsewhere).
- **Paint types with real coverage** — distemper (80 sq ft/L/coat), standard emulsion (100), premium emulsion (120), enamel (80); 1–3 coats; editable paint, primer and labour prices.
- **Finish guide** — matte vs satin vs semi-gloss, in plain words.
- **Shopping list** — tins, primer, putty, rollers, brushes, tape and sandpaper worked out from the room size; one-tap copy for the shop counter.
- **Weekend plan** — an 8-step Saturday–Sunday checklist with a progress ring, remembered between visits.
- **Saved rooms** — save each room of a flat and see the whole-job total; load any room back into the estimator.
- **Copyable estimate** — a plain-text summary to paste into WhatsApp or notes.

## Hand-checked example

Default room 12 × 10 ft, 10 ft ceiling, 1 door, 2 windows, ceiling included:

- Walls: 2 × (12 + 10) × 10 = 440 sq ft; openings: 21 + 2 × 15 = 51 sq ft; ceiling: 120 sq ft → **509 sq ft**
- Premium emulsion, 2 coats at 120 sq ft/L: 509 × 2 ÷ 120 = **8.5 L exact → buy 9 L (4 + 4 + 1 tins)**
- Primer at 100 sq ft/L: 509 ÷ 100 = 5.1 L → **buy 6 L (4 + 1 + 1)**
- Cost: paint 9 × ₹450 + primer 6 × ₹280 = ₹5,730; labour 509 × ₹18 = ₹9,162 → **estimated total ₹14,892**

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), Fraunces + Inter type, a full-screen cinematic intro (tap to skip, quick on return visits), AI-generated warm photography with slow Ken Burns drift, and a "painter's studio" layout: sticky room preview + tin label beside the controls. No plain violet/green/blue themes, no emoji icons — inline SVG only.

## Tech

One self-contained `index.html` (plus two photos). No backend, no signup, no tracking. Saved rooms, checklist, colour and finish live in `localStorage` only. Works offline after first load apart from fonts.

## Files

- `index.html` — the whole app
- `paintkit-hero.webp`, `paintkit-flatlay.webp` — AI-generated photography
- `qa-test.js` — headless jsdom QA suite
- `favicon.svg`, `404.html`, `robots.txt`, `.nojekyll`, `LICENSE`, `MANIFEST.txt`

## QA

Headless jsdom assertions cover the estimator maths (hand-checked above), tin-mix rounding, colour/accent switching, finish picker, shopping list, weekend-plan persistence, saved-room totals and loading, copy actions, coach tour and intro skip. See `qa-test.js`.

## Licence

MIT — see `LICENSE`.
