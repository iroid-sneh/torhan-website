* [ ] 

# Premium Editorial Website Playbook

A reusable recipe for building award-site-quality landing pages in plain **HTML + CSS + JS**
with **Lenis** smooth scroll and **GSAP** ScrollTrigger.

Derived from the "Workforce Website v1" build. Everything here is verified working code,
not pseudocode. Swap the tokens, the font and the reference site - the machinery stays the same.

---

## 0. How to use this file

Paste this into a new project and give the agent a prompt like:

> Build a site using `PREMIUM-WEB-PLAYBOOK.md`.
> **Content source:** `<url or pasted copy>`
> **Reference sites (aesthetic):** `<url1>`, `<url2>`
> **Display font:** `<file.otf>` (or a Google font)
> **Theme:** `<paste the Colors block, or name a palette>`
> **Vibe:** editorial-bold / calm-SaaS / brutalist / luxury

The agent should then follow Phases 1 → 5 below in order.

**Non-negotiables** - the four rules that separate this from generic AI output:

1. **Never invent content.** Extract the real copy first, keep it verbatim. Add
   supporting text (eyebrows, section sub-lines) only where a section has none, and never
   invent statistics - derive numbers from copy that already exists.
2. **One display face, used huge.** The single biggest driver of "premium" is a condensed
   display font set at 10–15vw. Timid type = generic site.
3. **Verify in a real browser.** Screenshot every section at 1440 and 390 before claiming
   it's done. Most bugs in this playbook's checklist were found by looking, not by reasoning.
4. **No em dashes (—), anywhere.** Not in copy, titles, alt text, code comments or these
   docs. Use a normal dash with spaces (` - `), or rewrite with a comma or full stop.
   Placeholders use `-` too (e.g. an unknown date shows `-`).

---

## 1. Phase 1 - Extract the content

Do this **before** any design work.

```bash
# Most modern sites are JS-rendered; a plain fetch returns an empty shell.
# Drive a real browser and read innerText.
```

```js
// via Playwright / puppeteer
await page.goto(URL);
await page.evaluate(() => document.body.innerText);
```

Capture, in order: nav links · hero headline · hero subtext · every CTA label ·
every section heading · each feature name + description · stats · testimonials (with
name, role, company) · pricing · FAQ · footer columns · legal line.

Save it verbatim. This is the spec - the design serves this text, not the reverse.

### Content gaps you ARE allowed to fill

| Gap                                   | Fill with                                          |
| ------------------------------------- | -------------------------------------------------- |
| Section has a heading but no sub-line | One clarifying sentence in the brand's voice       |
| No section numbering                  | `[ 01 ] The Command Center` style eyebrows       |
| Stats exist only inside prose         | A stats band reusing **those exact numbers** |
| Placeholder like "Dashboard Preview"  | A real CSS mock (see §6.6) - a huge upgrade      |

Never invent: customer names, review counts, certifications, percentages.

---

## 2. Phase 2 - Read the reference sites

Screenshot each reference at 1440px, plus 2–3 scroll positions. Extract these
specific decisions rather than a vague vibe:

- **Base**: light or dark? one flat ground, or alternating bands?
- **Type scale**: how many vw does the biggest headline occupy?
- **Container**: edge-to-edge, or a max-width with visible gutters?
- **Section rhythm**: how much air between blocks?
- **Accent**: how many saturated colors? (Great sites usually use exactly one.)
- **Corner radius**: sharp, soft, or pill?
- **Signature move**: every good site has one. A giant stat panel, a masked line
  reveal, a marquee, a sticky split. Identify it and rebuild it.

Write these down before opening a CSS file.

---

## 3. Phase 3 - File structure

```
project/
├── index.html
├── css/style.css
├── js/main.js
└── assets/fonts/YourDisplay.otf
```

Serve over HTTP - `file://` blocks `@font-face`:

```bash
python -m http.server 5599
```

### CDN block (end of `<body>`)

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="js/main.js"></script>
```

### Inline favicon (avoids a 404 on every load)

```html
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23041534'/%3E%3Ccircle cx='21' cy='11' r='4.5' fill='%23316bf3'/%3E%3C/svg%3E" />
```

---

## 4. The token layer - this is what makes it theme-swappable

**Every color, size and easing lives in `:root`.** Change these ~20 lines and the whole
site re-themes without touching a single rule below it.

```css
:root {
  /* ---- SURFACES ---- */
  --paper:      #f6fafe;   /* page ground            */
  --paper-2:    #eaeef2;   /* subtle raised band     */
  --paper-3:    #dfe3e7;   /* hairlines on light     */
  --white:      #ffffff;   /* cards                  */
  --ink:        #041534;   /* darkest - dark sections + display type */
  --ink-2:      #0a1a3a;

  /* ---- INK ---- */
  --fg:         #041534;
  --fg-mid:     #45464e;   /* body copy              */
  --fg-dim:     #75777f;   /* meta, labels           */
  --line:       #c5c6cf;   /* borders                */

  /* ---- BRAND: exactly one saturated accent ---- */
  --accent:     #0051d5;
  --accent-2:   #316bf3;   /* lighter, for dark bgs  */
  --accent-3:   #7fa5f5;   /* tint                   */
  --accent-sf:  #e9f0ff;   /* surface tint           */

  /* ---- TYPE ---- */
  --display: "Druk Text", "Haettenschweiler", "Arial Narrow", Impact, sans-serif;
  --head:    "Hanken Grotesk", system-ui, sans-serif;
  --body:    "Inter", system-ui, sans-serif;

  /* ---- LAYOUT ---- */
  --wrap:  1440px;   /* 1320 for a tighter SaaS feel */
  --gut:   40px;
  --r-sm:  .5rem;
  --r:     1rem;
  --r-lg:  1.5rem;

  /* ---- MOTION ---- */
  --ease: cubic-bezier(.16, 1, .3, 1);  /* expo-out; the "expensive" easing */
}

@media (max-width: 768px) { :root { --gut: 20px; } }
```

### Theme recipes

Swap only the token block:

| Theme                                | paper       | ink         | accent      |
| ------------------------------------ | ----------- | ----------- | ----------- |
| **Sentinel** (corporate trust) | `#f6fafe` | `#041534` | `#0051d5` |
| **Bone** (luxury / studio)     | `#f2efe9` | `#171512` | `#c4552d` |
| **Void** (dark-first tech)     | `#0a0a0b` | `#f5f5f5` | `#c8ff2f` |
| **Paper** (editorial print)    | `#ffffff` | `#111111` | `#ff3b1f` |
| **Mist** (calm fintech)        | `#f7f8fa` | `#0d1b2a` | `#00875a` |

For a **dark-first** theme, flip the meanings: `--paper` becomes near-black,
`--fg` becomes near-white, `--white` (cards) becomes `rgba(255,255,255,.045)`,
and `--line` becomes `rgba(255,255,255,.11)`.

### Reset

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: var(--body);
  background: var(--paper);
  color: var(--fg);
  font-size: 16px;
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

ul { list-style: none; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
svg, img { display: block; max-width: 100%; }
::selection { background: var(--accent); color: #fff; }

.wrap {
  width: 100%;
  max-width: var(--wrap);
  margin-inline: auto;
  padding-inline: var(--gut);
}
```

---

## 5. The type system

### Loading a trial/licensed display font

```css
@font-face {
  font-family: "Druk Text";
  src: url("../assets/fonts/DrukText-Bold-Trial.otf") format("opentype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

Always include a **condensed** fallback stack so the layout doesn't explode if it fails:
`"Haettenschweiler", "Arial Narrow", Impact, sans-serif`.

### The three-role system

| Role              | Font                                             | Where                                                      |
| ----------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| **Display** | Condensed grotesque (Druk, Anton, Archivo Black) | Hero, section heads, card titles, numbers, footer wordmark |
| **Head**    | Neutral geometric (Hanken Grotesk, Satoshi)      | Pull-quotes, statements, panel titles                      |
| **Body**    | UI workhorse (Inter)                             | Paragraphs, labels, nav, buttons                           |

### Scale

```css
.hero__title {
  font-family: var(--display);
  font-size: clamp(3.1rem, 10.6vw, 11rem);   /* the money line */
  line-height: .86;                           /* < 0.9 for display */
  letter-spacing: -.015em;
  text-transform: uppercase;
}

.h2 {
  font-family: var(--display);
  font-size: clamp(2.75rem, 6.2vw, 6.5rem);
  line-height: .92;
  text-transform: uppercase;
}

.eyebrow {
  font-size: 12px; font-weight: 600;
  letter-spacing: .18em; text-transform: uppercase;
  color: var(--accent);
}

.lead { font-size: clamp(1.06rem, 1.35vw, 1.25rem); line-height: 1.55; color: var(--fg-mid); max-width: 46ch; }
```

**Rules that matter:**

- Display type: `line-height` between `.82` and `.94`, negative tracking, uppercase.
- Body copy: cap at `~46ch`. Wider is unreadable and looks amateur.
- No em dashes (—) in any copy: use ` - ` (see Non-negotiable #4).
- Mobile needs a **separate, larger** vw multiplier - see §9 gotcha #4.

---

## 6. Section grammar

The editorial vocabulary. Mix and match; a strong page uses 6–9 of these.

### 6.1 Preloader (optional - drop it for SaaS)

Counter 0→100 + display word mask-up, then the panel wipes away. Adds perceived
craft on a portfolio/agency site; **remove it for conversion-focused SaaS.**

### 6.2 Split hero (SaaS) vs full-bleed hero (editorial)

**Editorial** - headline occupies the whole viewport, meta pinned to the bottom:

```html
<section class="hero">
  <div class="hero__grid" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="pill" data-fade><span class="pill__dot"></span>Trust line</div>
  <h1 class="hero__title">
    <span class="line">First</span>
    <span class="line">Second</span>
    <span class="line line--alt">Third</span>
  </h1>
  <div class="hero__bottom">
    <div><p class="lead" data-split-words>…</p><div class="hero__actions">…</div></div>
    <ul class="checks" data-stagger>…</ul>
  </div>
  <div class="hero__scroll"><span>Scroll</span><i></i></div>
</section>
```

```css
.hero {
  position: relative; min-height: 100svh;
  padding: 132px var(--gut) 96px;
  display: flex; flex-direction: column; justify-content: space-between;
  max-width: var(--wrap); margin-inline: auto; overflow: hidden;
}
/* faint vertical rules = instant editorial structure */
.hero__grid { position: absolute; inset: 0 var(--gut); display: grid;
  grid-template-columns: repeat(5, 1fr); pointer-events: none; z-index: 0; }
.hero__grid i { border-left: 1px solid rgba(4,21,52,.05); }
.hero__grid i:last-child { border-right: 1px solid rgba(4,21,52,.05); }
.hero > * { position: relative; z-index: 1; }

.hero__bottom {
  display: grid; grid-template-columns: minmax(0,1fr) auto;
  gap: 40px; align-items: end;
  padding-top: 34px; border-top: 1px solid var(--line);
}
.hero__scroll { position: absolute; left: var(--gut); bottom: 34px; }
```

**Split** - copy left, product card right, inline stat row under. Use for SaaS.

### 6.3 Split section header (use everywhere)

Big display heading left, supporting paragraph right, bottom-aligned. This one
pattern carries most of the "designed" feeling.

```css
.sec-head--split {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
  gap: 48px; align-items: end;
}
@media (max-width: 900px) {
  .sec-head--split { grid-template-columns: 1fr; align-items: start; gap: 28px; }
}
```

### 6.4 Numbered rows (best list pattern there is)

Beats a card grid for 5–8 short items. Hover fills from the bottom and shifts the title.

```css
.row {
  position: relative; display: grid;
  grid-template-columns: 90px minmax(0,1fr) 160px 60px;
  align-items: center; gap: 20px;
  padding: clamp(22px,2.6vw,34px) 0;
  border-bottom: 1px solid var(--line);
  cursor: pointer; overflow: hidden;
}
.row::before {
  content: ""; position: absolute; inset: 0; z-index: 0;
  background: var(--ink); transform: translateY(101%);
  transition: transform .6s var(--ease);
}
.row:hover::before { transform: translateY(0); }
.row > * { position: relative; z-index: 1;
  transition: color .5s var(--ease), transform .6s var(--ease); }
.row:hover > *          { color: var(--white); }
.row:hover .row__title  { transform: translateX(24px); }
```

### 6.5 Statement / manifesto

One big sentence at `clamp(1.7rem, 4.4vw, 3.9rem)`, `max-width: 20ch`. Optionally
scrub each word from faded to solid (§7.5). **Drop the scrub for calm sites.**

### 6.6 Real CSS product mock

Never ship a gray "Screenshot here" box. Build a browser chrome bar + sidebar +
stat tiles + a bar chart from `<i style="--h:70%">` + data rows with avatar chips.
It costs ~60 lines of CSS and reads as genuinely custom.

### 6.7 Big stat panels

Title top-left, icon top-right, giant display number, paragraph. Alternate
white / tinted / accent backgrounds.

**Sizing warning:** don't use `justify-content: space-between` with a tall
`min-height` - it creates a dead void. Let content size the card and use a
number around `clamp(3.4rem, 5.6vw, 5.2rem)` for a 3-up grid.

### 6.8 Marquee

```css
.marquee { overflow: hidden; white-space: nowrap; background: var(--ink); color: #fff; }
.marquee__track { display: flex; width: max-content; }
.marquee__set span { font-family: var(--display); font-size: clamp(1.5rem,3.2vw,2.6rem);
  text-transform: uppercase; padding-inline: 26px; }
```

### 6.9 Accent CTA panel

A single saturated rounded block, centered display headline, two buttons, fine print.
The one place the accent goes full-bleed.

### 6.10 Footer wordmark

Giant brand name at very low opacity, fitted edge-to-edge (§8). The classic closer.

---

## 7. The motion system

### 7.1 Lenis + GSAP wiring (always exactly this)

```js
gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = matchMedia("(hover: none), (max-width: 1024px)").matches;

let lenis = null;
function initLenis() {
  if (reduced || typeof Lenis === "undefined") return;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    lerp: 0.09,
  });
  lenis.on("scroll", ScrollTrigger.update);          // keep ST in sync
  gsap.ticker.add((time) => lenis.raf(time * 1000)); // one RAF loop, not two
  gsap.ticker.lagSmoothing(0);
}
```

### 7.2 Text splitter - no SplitType dependency

Two functions. `splitWords` for stagger, `splitLines` for mask reveals.
`splitLines` groups words by measured `offsetTop`, so it finds **real visual lines**.

```css
.split-line { display: block; overflow: hidden; }
.split-line > i { display: block; font-style: inherit; will-change: transform; }
.split-word { display: inline-block; will-change: transform, opacity; }
```

```js
function splitWords(el) {
  if (el.dataset.splitDone === "words") return [...el.querySelectorAll(".split-word")];
  const frag = document.createDocumentFragment(), words = [];
  [...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((chunk) => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) return frag.appendChild(document.createTextNode(" "));
        const s = document.createElement("span");
        s.className = "split-word";
        s.textContent = chunk;
        frag.appendChild(s); words.push(s);
      });
    } else frag.appendChild(node.cloneNode(true));
  });
  el.innerHTML = ""; el.appendChild(frag);
  el.dataset.splitDone = "words";
  return words;
}

const lineCache = new WeakMap();
function splitLines(el) {
  // cache original markup so this is re-runnable on resize
  if (!lineCache.has(el)) lineCache.set(el, el.innerHTML);
  else el.innerHTML = lineCache.get(el);

  // 1. wrap every word so each has a measurable box
  const frag = document.createDocumentFragment();
  [...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((chunk) => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) return frag.appendChild(document.createTextNode(" "));
        const s = document.createElement("span");
        s.className = "m-word"; s.style.display = "inline-block";
        s.textContent = chunk; frag.appendChild(s);
      });
    } else frag.appendChild(node.cloneNode(true));
  });
  el.innerHTML = ""; el.appendChild(frag);

  // 2. group by vertical offset; <br> forces a break
  const lines = []; let current = null, lastTop = null;
  [...el.childNodes].forEach((node) => {
    if (node.nodeName === "BR") { current = null; lastTop = null; return; }
    if (node.nodeType !== 1 || !node.classList.contains("m-word")) return;
    const top = Math.round(node.offsetTop);
    if (current === null || (lastTop !== null && Math.abs(top - lastTop) > 4)) {
      current = []; lines.push(current);
    }
    lastTop = top; current.push(node.textContent);
  });
  if (!lines.length) lines.push([el.textContent.trim()]);

  // 3. rebuild as overflow-hidden masks with a translatable inner
  el.innerHTML = "";
  return lines.map((words) => {
    const wrapEl = document.createElement("span");
    wrapEl.className = "split-line";
    const inner = document.createElement("i");
    inner.textContent = words.join(" ");
    wrapEl.appendChild(inner); el.appendChild(wrapEl);
    return inner;
  });
}
```

> **Critical:** call these only after `document.fonts.ready` - otherwise you measure
> the fallback font's line breaks. See §7.7.

### 7.3 Hero entrance

```js
gsap.timeline({ defaults: { ease: "expo.out" } })
  .from(pill,      { y: 24, autoAlpha: 0, duration: .9 })
  .from(lineInners,{ yPercent: 115, duration: 1.35, stagger: .09 }, "-=.65")
  .from(leadWords, { yPercent: 60, autoAlpha: 0, duration: .9, stagger: .016,
                     ease: "power3.out" }, "-=.95")
  .from(actions,   { y: 26, autoAlpha: 0, duration: .9 }, "-=.7")
  .from(checks,    { x: 22, autoAlpha: 0, duration: .8, stagger: .08 }, "-=.8")
  .from(".hero__grid i", { scaleY: 0, transformOrigin: "top",
                           duration: 1.4, stagger: .06 }, 0);
```

Overlap with negative offsets (`"-=.65"`) - sequential timelines feel slow.

### 7.4 Scroll reveals

```js
// masked headings
gsap.utils.toArray("[data-split-line]").forEach((el) => {
  gsap.from(splitLines(el), {
    yPercent: 115, duration: 1.15, ease: "expo.out", stagger: .08,
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
});

// paragraph word-stagger
gsap.utils.toArray("[data-split-words]").forEach((el) => {
  gsap.from(splitWords(el), {
    yPercent: 70, autoAlpha: 0, duration: .85, ease: "power3.out", stagger: .015,
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
});

// grids
gsap.from(grid.querySelectorAll("[data-card]"), {
  y: 60, autoAlpha: 0, duration: 1.05, ease: "power3.out", stagger: .09,
  scrollTrigger: { trigger: grid, start: "top 85%", once: true },
});
```

Always `once: true` for entrances - replaying on scroll-back is cheap-looking.

### 7.5 Signature effects (pick 2–3 max)

```js
// A. Manifesto word wipe - the payjustnow/studio move
gsap.to(splitWords(manifesto), {
  color: "#041534", ease: "none", stagger: 1,
  scrollTrigger: { trigger: manifesto, start: "top 78%", end: "bottom 55%", scrub: .6 },
});
// CSS: .manifesto .split-word { color: rgba(4,21,52,.16); }

// B. Velocity-reactive marquee
const tween = gsap.to(track, { x: -width, duration: 18, ease: "none", repeat: -1,
  modifiers: { x: (x) => (parseFloat(x) % width) + "px" } });
lenis.on("scroll", ({ velocity }) => {
  tween.timeScale((velocity < 0 ? -1 : 1) * Math.min(6, 1 + Math.abs(velocity) * .18));
});

// C. Magnetic buttons
el.addEventListener("mousemove", (e) => {
  const r = el.getBoundingClientRect();
  gsap.to(el, { x: (e.clientX - (r.left + r.width/2)) * .32,
                y: (e.clientY - (r.top + r.height/2)) * .32,
                duration: .6, ease: "power3.out" });
});
el.addEventListener("mouseleave", () =>
  gsap.to(el, { x: 0, y: 0, duration: .8, ease: "elastic.out(1, .4)" }));

// D. Lerped custom cursor (desktop only)
gsap.ticker.add(() => {
  pos.x += (target.x - pos.x) * .18;
  pos.y += (target.y - pos.y) * .18;
  gsap.set(cursor, { x: pos.x, y: pos.y });
});

// E. Counters
gsap.to(obj, { v: end, duration: 2, ease: "power2.out",
  onUpdate: () => el.textContent = Math.round(obj.v).toLocaleString("en-US") });
```

### 7.6 Motion budget

| Site type                   | Loader | Split lines | Word stagger | Scrub | Cursor | Magnet | Marquee |
| --------------------------- | :----: | :---------: | :----------: | :---: | :----: | :----: | :-----: |
| Agency / portfolio          |   ✅   |     ✅     |      ✅      |  ✅  |   ✅   |   ✅   |   ✅   |
| Premium brand               |   ➖   |     ✅     |      ✅      |  ✅  |   ➖   |   ✅   |   ✅   |
| **SaaS / conversion** |   ❌   |  hero only  |      ❌      |  ❌  |   ❌   |   ❌   |   ❌   |

For SaaS, collapse every reveal into one rule:

```js
gsap.utils.toArray("section:not(.hero)").forEach((section) => {
  const items = gsap.utils.toArray("[data-in]", section);
  if (!items.length) return;
  gsap.from(items, { y: 24, autoAlpha: 0, duration: .8, ease: "power3.out", stagger: .06,
    scrollTrigger: { trigger: section, start: "top 80%", once: true } });
});
```

### 7.7 Boot order (this order matters)

```js
function init() {
  initLenis();
  initNav();
  fitAll();        // size fitted text BEFORE it gets line-split
  initReveals();
  initCounters();
  initMarquee();

  let t;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(() => { fitAll(); ScrollTrigger.refresh(); }, 250);
  });
  window.addEventListener("load", () => { fitAll(); ScrollTrigger.refresh(); });
}

// wait for the display face so all measuring uses the real metrics
if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
else window.addEventListener("DOMContentLoaded", init);
```

### 7.8 Reduced motion

```js
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
// skip Lenis, skip timelines, set counters to their final value immediately
```

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
  }
}
```

---

## 8. `fitText` - make any wordmark span its container exactly

Solves the #1 big-type bug: `font-size: 20vw` keeps growing past a `max-width`
container, and `overflow: hidden` silently clips the last letter.

Measures the **real rendered advance width**, so it self-corrects for any font,
weight or letter-spacing - including the fallback face.

```js
function fitText(el) {
  const avail = el.clientWidth;
  if (!avail) return;
  const cs = getComputedStyle(el);
  const REF = 200;

  const probe = document.createElement("span");
  probe.style.cssText =
    "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;" +
    `font-family:${cs.fontFamily};font-weight:${cs.fontWeight};` +
    `font-style:${cs.fontStyle};letter-spacing:${cs.letterSpacing};` +
    `text-transform:${cs.textTransform};font-size:${REF}px;`;
  probe.textContent = el.textContent.trim();
  document.body.appendChild(probe);
  const ratio = probe.getBoundingClientRect().width / REF;
  probe.remove();

  if (!ratio) return;
  el.style.fontSize = (avail / ratio) * 0.99 + "px";   // 0.99 = safety margin
}
const fitAll = () => document.querySelectorAll("[data-fit]").forEach(fitText);
```

```html
<div class="foot__big" data-fit aria-hidden="true">BrandName</div>
```

```css
.foot__big {
  font-family: var(--display);
  font-size: min(17vw, 15rem);   /* conservative no-clip fallback before JS runs */
  line-height: .82;
  white-space: nowrap;
  text-transform: uppercase;
  color: rgba(4, 21, 52, .07);
  user-select: none;
}
```

---

## 9. Gotchas - every one of these was a real bug

**1. CSS specificity beats component classes.**
`.foot__box a` is `(0,1,1)`; `.btn--light` is `(0,1,0)` - so the descendant rule wins and
paints your white button's label white-on-white. Happened three separate times.

```css
/* ✗ */ .foot__box a  { color: var(--fg-mid); }
/* ✓ */ .foot__box ul a { color: var(--fg-mid); }
/* ✓ */ .menu a:not(.btn) { color: var(--fg-mid); }
```

**2. Broad element selectors leak into nested markup.**
`.hero__stats span { font-size: 12.5px }` also hit the `<span data-count>` inside
`<strong>`, rendering "10,000+" as a tiny "10,000" beside a full-size "+".
Use the direct-child combinator: `.hero__stats > li > span`.

**3. `vw` font-size + capped container = clipping.**
Past `--wrap`, the viewport grows but the box doesn't. Use `fitText` (§8), or size
from the container.

**4. Mobile needs its own display scale.**
`clamp(3.1rem, 10.6vw, 11rem)` gives only 41px at 390px wide - the clamp *floor* wins and
the type looks timid. Add a breakpoint bump:

```css
@media (max-width: 560px) { .hero__title { font-size: clamp(3rem, 16vw, 5rem); } }
```

**5. Measure only after `document.fonts.ready`.**
Line-splitting or fitting against the fallback face gives wrong line breaks that never
correct themselves.

**6. Hero must fit `100svh`.**
Huge type easily pushes the CTAs below the fold. Budget it: nav + eyebrow +
(lines × size × line-height) + lead + buttons ≤ viewport. Widen the lead column to
drop a line before you shrink the headline. Pin the scroll cue with `position: absolute`
so it doesn't add to the stack.

**7. A fixed nav over alternating light/dark sections.**
Either commit to one ground, or toggle a class per dark section:

```js
let darkCount = 0;
document.querySelectorAll(".quotes, .cta, .foot").forEach((sec) => {
  ScrollTrigger.create({ trigger: sec, start: "top top+=54", end: "bottom top+=54",
    onToggle: (self) => {
      darkCount += self.isActive ? 1 : -1;
      nav.classList.toggle("is-dark", darkCount > 0);
    }});
});
```

A counter, not a boolean - adjacent dark sections would otherwise cancel each other out.

**8. Overlay menus need their own nav state.** When a dark menu opens over a light nav,
the logo and burger vanish. Cover it: `.is-menu-open .nav__burger i { background: #fff; }`

**9. Use `svh`, not `vh`,** for mobile hero height - avoids the browser-chrome jump.

**10. Only `once: true` triggers, or clean up.** Re-splitting text on resize after an
entrance has played will reset elements to their hidden state.

---

## 10. QA checklist

Run before declaring done.

```
[ ] Screenshot hero, every section, footer at 1440
[ ] Screenshot the same at 390
[ ] Hero CTAs visible without scrolling at 1440×900
[ ] Browser console: 0 errors (incl. favicon 404)
[ ] No em dashes: grep -rn "—" src index.html returns nothing
[ ] Fitted wordmark not clipped at 1280 / 1520 / 1920
[ ] Every button: label actually visible (check computed color vs background)
[ ] Mobile menu opens, closes, and its links scroll correctly
[ ] Counters land on the right final values
[ ] No horizontal scrollbar at any width
[ ] Tab through: focus order sane, nothing keyboard-trapped
[ ] prefers-reduced-motion: content visible, no animation
[ ] All assets 200 (html / css / js / font)
```

Quick programmatic checks:

```js
// clipping
const el = document.querySelector("[data-fit]");
el.scrollWidth > el.clientWidth;              // must be false

// invisible button labels
[...document.querySelectorAll(".btn")].map(b => {
  const s = getComputedStyle(b);
  return [b.textContent.trim(), s.color, s.backgroundColor];
});

// horizontal overflow
document.documentElement.scrollWidth > window.innerWidth;   // must be false
```

---

## 11. Quick-start skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Brand - Proposition</title>
<meta name="description" content="…" />
<link rel="icon" href="data:image/svg+xml,…" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header class="nav" id="nav">…</header>
  <div class="menu" id="menu">…</div>

  <main id="top">
    <section class="hero">…</section>
    <section class="marquee">…</section>
    <section class="showcase">…</section>   <!-- product mock -->
    <section class="statement">…</section>
    <section class="benefits">…</section>   <!-- numbered rows -->
    <section class="stats">…</section>
    <section class="features">…</section>   <!-- card grid -->
    <section class="quotes">…</section>
    <section class="cta">…</section>
    <footer class="foot">…</footer>
  </main>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

---

## 12. Why this reads as "premium" - the short version

1. **One display face, set enormous.** More than any other single choice.
2. **One accent color.** Two saturated colors halves the perceived quality.
3. **Hairlines and grids.** 1px rules at 5% opacity imply an underlying system.
4. **Asymmetry.** Display left / copy right beats centered everything.
5. **Overlapping motion.** Negative timeline offsets; nothing waits its turn.
6. **`expo.out` easing.** `cubic-bezier(.16,1,.3,1)` - fast out, long settle.
7. **Real mocks, never placeholders.**
8. **Restraint on repeat.** Signature moves once or twice, not per section.
9. **Generous whitespace.** `clamp(90px, 11vw, 160px)` section padding.
10. **Verified in a browser.** The gap between "should work" and "looks right" is
    where all the quality lives.
