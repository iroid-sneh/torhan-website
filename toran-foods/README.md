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
| Logo (placeholder SVG) | `Logo` in `src/components/Nav.jsx` |

## Pages

`/` Home · `/about` About + owner background · `/restaurants` Restaurant chains
(Inara · Coming soon · Catering) · `/restaurants/inara` photos, reserve, upcoming
events + ticket links, Coffee Rave glimpses, location · `/catering` · `/contact`
· `/reserve` · `/feedback` · `/careers`

## Still to do before launch

- Replace every `TBA` / Lorem Ipsum in `src/content.js` (search for `TBA`).
- Swap the logo SVG and fonts for the client's brand files; update `:root` colours.
- Replace Unsplash stand-in photos with real photos.
- **Forms are front-end only.** Wire `onSubmit` in `src/components/Form.jsx` to an
  email service (EmailJS / Formspree / a small API).
- Set `inara.orderHref` when the food-ordering app exists (button shows "Soon" until then).
- Hosting: it's a single-page app — `public/_redirects` (Netlify) and `vercel.json`
  (Vercel) already route every path to `index.html`.
