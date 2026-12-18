# Toran Foods - website

React + Vite site for Toran Foods LLP, built on `../PREMIUM-WEB-PLAYBOOK.md`
(Lenis smooth scroll + GSAP ScrollTrigger, one display face, one accent).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
```

## Two designs (client review)

Both designs ship in one build. A **V1 / V2** switch sits at the bottom centre of every page.

| | Code | Link |
|---|---|---|
| V1 (first build) | `src/v1/` | `/?v=1` |
| V2 (current, default) | `src/` | `/?v=2` |

- Only the chosen design loads, CSS included. Switching reloads the page, and the choice is
  remembered in the browser.
- Both designs read the same `src/content.js`, so copy, photos and links are edited once.
- Page code is separate: a change to a page in `src/pages/` does not reach `src/v1/pages/`.
- Once the client chooses, delete `src/v1/` (or move it over `src/`), delete
  `src/VersionSwitch.jsx`, and in `src/main.jsx` import the chosen `App` and `global.css` directly.

## Writing rule: no em dashes

Never use an em dash (—) anywhere in the site: copy, page titles, alt text, comments or docs.
Use a normal dash with spaces (` - `) instead, or a comma or full stop. Placeholders also use
`-`. Check before each handover: `grep -rn "—" src index.html` should return nothing.

## Where things live

| What | File |
|---|---|
| **All copy, contacts, outlets, events, openings, photos** | `src/content.js` |
| Theme (colours, fonts, spacing, easing) | `:root` block at the top of `src/styles/global.css` |
| Motion (Lenis, reveals, marquee, nav-over-dark) | `src/lib/motion.js` |
| Pages | `src/pages/*` |
| Enaraa logos (from the brand kit; also the nav logo via `Logo` in `src/components/Nav.jsx`) | `public/brand/*.svg`, paths in `logos` in `src/content.js` |

## Brand

**Toran Foods LLP is the main brand; Enaraa is one restaurant under it** (client meeting,
18 Dec 2026).

- **Toran Foods** (every page except Enaraa's) uses ONE colour from the kit: **olive `#483B11`**
  and its tints. Change it in the `:root` "Toran Foods" block at the top of each `global.css`
  (`src/styles/` and `src/v1/styles/`).
- **Enaraa page** (`/restaurants/enaraa`) switches to the full kit combination, maroon + gold + olive,
  through `html[data-brand="enaraa"]`, which `App.jsx` sets from the route.
- **Logo:** the kit has no Toran Foods logo yet, so `src/ToranMark.jsx` (a small toran: lintel,
  marigolds, mango leaf) stands in, used in the nav of both designs and in v2's preloader.
  Enaraa's own logo appears only where Enaraa is presented (its page, its tiles and cards).

Brand kit (`files/`, Enaraa, 27-12-2025):

| Colour | Value |
|---|---|
| Maroon | `#38110E` |
| Gold | `#A08550` (the PDF prints `#38110E` under gold; RGB 160,133,80 is correct) |
| Olive | `#483B11` |

| Type | Use |
|---|---|
| Title `--script` | Kit asks for **Snell Roundhand**, which has no web licence. **Pinyon Script** (Google Fonts) stands in. Add a licensed webfont and put it first in `--script` to switch. |
| Heading / body | Cormorant Garamond Light. Body copy uses weight 400 on screen for legibility; set `--w-body: 300` to match the PDF exactly. |
| Quotes | Cormorant Garamond Medium Italic |

Enaraa logo colourways: gold + olive bird on maroon or photos, gold + maroon bird on ivory or olive,
olive + maroon bird on gold. The old `/restaurants/inara` URL redirects to `/restaurants/enaraa`.

## Pages

`/` Home · `/about` About + owner background · `/restaurants` Restaurant chains
(Enaraa · Coming soon · Catering) · `/restaurants/enaraa` photos, reserve, upcoming
events + ticket links, Coffee Rave glimpses, location · `/catering` · `/contact`
· `/reserve` · `/feedback` · `/careers`

## Still to do before launch

- Replace every `TBA` / Lorem Ipsum in `src/content.js` (search for `TBA`).
- Toran Foods itself has no logo in the brand kit, so the nav shows the Enaraa logo.
- Replace Unsplash stand-in photos with real photos.
- **Forms are front-end only.** Wire `onSubmit` in `src/components/Form.jsx` to an
  email service (EmailJS / Formspree / a small API).
- Set `enaraa.orderHref` when the food-ordering app exists (button shows "Soon" until then).
- Hosting: it's a single-page app - `public/_redirects` (Netlify) and `vercel.json`
  (Vercel) already route every path to `index.html`.
