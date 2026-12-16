# Toran Foods — website

React + Vite site for Toran Foods LLP, built on `../PREMIUM-WEB-PLAYBOOK.md`
(Lenis smooth scroll + GSAP ScrollTrigger, one display face, one accent).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
```

## Where things live

| What | File |
|---|---|
| **All copy, contacts, outlets, events, openings, photos** | `src/content.js` |
| Theme (colours, fonts, spacing, easing) | `:root` block at the top of `src/styles/global.css` |
| Motion (Lenis, reveals, marquee, nav-over-dark) | `src/lib/motion.js` |
| Pages | `src/pages/*` |
| Enaraa logos (from the brand kit; also the nav logo via `Logo` in `src/components/Nav.jsx`) | `public/brand/*.svg`, paths in `logos` in `src/content.js` |

## Brand (from `files/`, Enaraa brand kit, 27-12-2025)

| Token | Value |
|---|---|
| Maroon `--maroon` | `#38110E` |
| Gold `--gold` | `#A08550` (the PDF prints `#38110E` under gold; RGB 160,133,80 is correct) |
| Olive `--olive` | `#483B11` |
| Title font `--script` | Kit asks for **Snell Roundhand**, which has no web licence. **Pinyon Script** (Google Fonts) stands in. Add a licensed webfont and put it first in `--script` to switch. |
| Heading / body | Cormorant Garamond Light. Body copy uses weight 400 on screen for legibility; set `--w-body: 300` to match the PDF exactly. |
| Quotes | Cormorant Garamond Medium Italic |

Logo colourways: gold + olive bird on maroon or photos, gold + maroon bird on ivory or olive,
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
- Hosting: it's a single-page app — `public/_redirects` (Netlify) and `vercel.json`
  (Vercel) already route every path to `index.html`.
