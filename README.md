# Teeloffel Galley — Next.js site

Multi-page Next.js 16 (App Router) site for Chef Jasirah Dalvi's Teeloffel Galley.
Every page is statically pre-rendered; fonts are self-hosted; images are served
as AVIF/WebP at the right size by `next/image`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploys to Vercel with zero config.

## Pages

| Route        | Contents                                                                 |
|--------------|--------------------------------------------------------------------------|
| `/`          | Banner → interactive timeline → services → features → photo strip → CTA  |
| `/about`     | Chef story, training, recognition                                        |
| `/services`  | Both services + everything included                                      |
| `/features`  | All 9 press features                                                     |
| `/gallery`   | All 70 photos, filterable, with keyboard lightbox                        |
| `/contact`   | Phone, email, hours, socials + WhatsApp enquiry form                     |

## Where to edit

- **All copy** (services, features, timeline, contact, socials): `lib/content.ts`
- **Photos + alt text + gallery categories**: `lib/photos.ts`, files in `public/images/`
- **Feature article links**: add `href: "https://…"` to any item in `features` and the card becomes a link
- **Colours**: `app/globals.css` `:root` — only #30574E, #666666, #C7C7C7, #000000 are used

## Logo

The Teeloffel Galley pretzel + script logo, lifted off its grey background into
transparent PNGs: `public/logo-mark.png` (pretzel), `public/logo-word.png`
(script) and `public/logo-full.png` (both). They're applied as CSS masks
(`.lm` / `.lw` in `globals.css`), so the artwork takes the surrounding text
colour — black on the light nav, silver on dark sections. `public/icon.png` is
the favicon.

## Preloader

`components/Preloader.tsx` — GSAP 0→100 counter; the pretzel fills from the
bottom and the script writes itself left → right in step with the count, then
the panel wipes up. Waits for the page `load`
event so it never reveals a half-loaded page. Plays once per browser session and
is skipped entirely for visitors with reduced-motion enabled.

## Menu & parallax

- `components/Nav.tsx` — the "Menu" pill opens a full-screen menu on every
  screen size (phone, tablet, desktop). Tablet/desktop get two columns with a
  photo; phones get a single column. Closes on link tap or Esc.
- `components/Parallax.tsx` — the banner photo drifts slower than the page as
  you scroll. Off for visitors with reduced-motion turned on.

## Timeline

`components/Timeline.tsx` — scroll-driven, no library. As you scroll the
kitchens, a green line draws down the list, the role nearest the middle of the
screen lights up, and the big counter (desktop) rolls to its number. The
collaborators then rise into view one by one, and the brand names light up word
by word as you scroll through them.
