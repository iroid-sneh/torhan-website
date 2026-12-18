# ERA Residence: Motion & Interaction Study

A teardown of <https://www.era-residence.com/> (studied 17 Dec 2026), done by
reading its live animation source and capturing frames of every page at 1440×900. It
covers how every animation is built, with real timings and eases, so we can rebuild
the *feel* on our own sites.

The last section, §14, maps each effect to where it now lives in the Toran Foods site.

> **Scope note.** Only the *motion techniques* are reused. ERA's photos, fonts, copy,
> logo and colours are not ours. Toran Foods keeps its own Enaraa brand kit.
>
> **Writing rule.** No em dashes (—) in the site or these docs: use a normal dash (` - `).

---

## 0. TL;DR: the eight signature moves

| # | Move | One-line recipe |
|---|------|-----------------|
| 1 | **Preloader → arch window** | Dark overlay masked with 4 layers (left / top / right rects + an arch-shaped SVG hole). GSAP tweens `--arch-y` 104vh→15vh→-100vh and `--arch-w` 24vw→36vw→125vw, so a round-topped window rises from the bottom and swallows the screen. |
| 2 | **Hero image settles** | During the dive the hero image scales `0.75 → 1` (origin *center top*), so the photo "comes down" into place behind the arch. |
| 3 | **Sticky hero that drifts and zooms** | Hero is `position: sticky` inside a 5-screen tall area. Scrubbed timeline: text moves up 1.25× faster than the photo, then the photo scales `1 → 2` (origin 50% 75%). |
| 4 | **The round arch rises** | Next section has `border-top-left/right-radius: 50rem` (a semicircle top) and a large negative `margin-top`, so it slides up over the pinned hero like a rising sun. Text set on a circular SVG path spreads apart (`word-spacing 0 → 10rem`) while you scroll. |
| 5 | **Text comes up** | Headings are split into characters that flip in (`rotateY 90→0`, `yPercent 50→0`, fade). Script accents roll in (`rotateX 90→0`, `x 10rem→0`). Paragraphs rise line by line out of masks (`yPercent 110→0`). Everything uses ease `Out` = `cubic-bezier(.25,1,.5,1)`, 1.2s, 0.3s delay. |
| 6 | **Horizontal scroll** | 4500px-tall section; its track is translated `x: -(scrollWidth - width)` with scrub. Title lines drift sideways at different speeds, and images inside reveal via `clip-path inset(0 100% 0 0) → 0` using `containerAnimation`. |
| 7 | **Zoom-out hand-off** | Pinned full-screen section scales `1 → 2` and fades `1 → 0` while the next arch section rises over it. |
| 8 | **Footer clip reveal** | The last CTA image is clipped `inset(0) → inset(8% 22%)` while the footer fades and scales `0.75 → 1` underneath, on a plum backdrop that sits behind the CTA. |

---

## 1. Tech stack

| Layer | What ERA uses |
|------|---------------|
| Builder | Webflow (classes like `hero-w`, `section.arch.clip`, `theme_on-*`) |
| Page transitions | **Barba.js** (`@barba/core`), one `default` transition |
| Animation | **GSAP 3.15**: ScrollTrigger, **SplitText**, **CustomEase** |
| Smooth scroll | **Lenis 1.3.21** + `lenis.css` |
| Extra | lottie-web (agency credit logo), Swiper (carousels), jQuery (Webflow runtime) |
| Custom JS | One ~59 KB module served from Slater (`initPreloader()` boots everything) |
| Fonts | Display `ambroise-francois-std` (condensed didone, ALL CAPS), body `Maison Neue Extended` 400/700, accent `sloop-script-three` (script) |

**Boot order:** `initPreloader()` → `initLenis()`, `initCookies()`, `initAllParallax()` →
first visit: `animatePreloaderIntro()`; repeat visit in the same tab (`sessionStorage.hasVisited`):
`animatePreloaderShort()`. The intro calls `initPageTransitions()` part-way through its
final "dive", and Barba's `once()` hook then runs `initScripts()`, which wires about 35
init functions.

`history.scrollRestoration = "manual"`, and `--_100svh` is set from `innerHeight` once.
Every resize runs a 40 ms debounce, then `ScrollTrigger.refresh(true)`.

---

## 2. Global motion tokens

```js
breakPoint  = 992        // desktop ≥ 992px; most pinned/horizontal effects are desktop-only
durS = 0.4               // hides / exits
durM = 0.8               // hovers, modal fades, page fade
durL = 1.2               // every reveal
stagger     = 0.1
delayReveal = 0.3        // default delay before any reveal fires
```

### CustomEase curves (all cubic-bezier)

| Name | Bezier | Used for |
|------|--------|----------|
| `Out` | `0.25, 1, 0.5, 1` | **all reveals**, hovers. Fast start, long soft landing |
| `In` | `0.5, 0, 0.75, 0` | hides, exits, the hero zoom |
| `InOut` | `0.75, 0, 0.25, 1` | arch rise, slide wipes, page fade-in, menu icon |
| `Ease` | `0.25, 0.1, 0.25, 1` | CSS default ease (nav hovers, hero drift, snap) |
| `Write` | `0.333, 0, 0.667, 1` | (defined, unused) |
| `diveIn` | `0.6, 0, 0, 1` | the preloader arch *dive* (slow start, violent finish) |
| `horScroll` | `0.25, 0, 0.75, 1` | the horizontal-scroll track |
| `loaderEase` | custom SVG path (stuttering progress) | the preloader progress line |

```
loaderEase = "M0,0,C0,0,0.13,0.34,0.238,0.442,0.305,0.506,0.322,0.514,0.396,0.54,
              0.478,0.568,0.468,0.56,0.522,0.584,0.572,0.606,0.61,0.719,0.714,0.826,
              0.798,0.912,1,1,1,1"
```

It's a "fake loading" curve: a quick jump, a plateau around 55%, a hesitation, then a finish.

### Lenis

```js
new Lenis({ duration: 1.2, smoothWheel: true, touchMultiplier: 2,
            easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
lenis.on("scroll", ScrollTrigger.update)
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
```

Scrollable panels inside modals get their own Lenis (`duration: .6`, `[data-lenis-scroll]`).

---

## 3. The preloader (the "round arch coming up" intro)

### 3.1 Markup (simplified)

```
[data-master-preloader]   full-screen bg cover, removed as soon as JS runs (prevents flash)
[data-preloader].preloader.theme_on-dark      ← position:fixed; top:0; bottom:-100vh;
   .preloader_ctn                                padding-bottom:100vh  (= 200vh tall!)
      .preloader_t      → logo symbol            data-part="ctn"
      .preloader_c grid → "Costa" | "ERA / RESIDENCE" + script "Estepona" (rotate -12deg) | "del Sol"
                          side words: data-part="h"  (c1 style: 25px, letter-spacing .8em)
                          title:      data-part="h"  (h3 display)
                          script:     data-part="a"  (64px, margin-top -24px, margin-left -32px)
      .preloader_b      → 1px × 96px progress line (data-part="line") + two-line caption (data-part="p")
   .preloader_bg_arch   → two outlined arch rings (.is-1 ×1.02, .is-2 ×1.1)
   .preloader_bg        → solid plum #340c24
      .preloader_bg_a   → huge faint script SVG, opacity 0 → .05
      .preloader_bg_decor → thin frame with chamfered corners, inset 24px
```

### 3.2 The mask trick (this is the whole effect)

```css
[data-preloader]{
  --arch-w: 36vw;
  --arch-h: calc(var(--arch-w) / (560 / 2592));   /* the arch SVG is 560×2592 */
  --arch-y: 100vh;
  mask-image:
    linear-gradient(white,white),            /* 1 left strip   */
    linear-gradient(white,white),            /* 2 top-centre   */
    linear-gradient(white,white),            /* 3 right strip  */
    url(preloader_arch.svg);                 /* 4 arch frame   */
  mask-size:
    calc(50% - var(--arch-w)/2 + 2px) 100%,
    calc(var(--arch-w) + 4px) calc(var(--arch-y) + 2px),
    calc(50% - var(--arch-w)/2 + 2px) 100%,
    var(--arch-w) var(--arch-h);
  mask-position: left top, center top, right top, center var(--arch-y);
  mask-repeat: no-repeat; mask-composite: add;
}
```

`preloader_arch.svg` is an **opaque frame with an arch-shaped hole**:

```svg
<svg viewBox="0 0 560 2592"><path fill="white"
  d="M560 2592H544V280C544 134 426 16 280 16S16 134 16 280V2592H0V0H560Z"/></svg>
```

The four layers together paint the whole overlay **except** an arch-shaped window whose top
sits at `--arch-y` and whose width is `--arch-w`. The page underneath (the hero) shows through
that window. Because the overlay is 200vh tall, a window parked at `104vh` is just off-screen.

The rings: `.is-1` / `.is-2` are absolutely positioned arches with the same top radius
(`border-top-*-radius: var(--arch-w)`), `width: calc(var(--arch-w)*1.02 | 1.1)`, plum fill
and a 1px outline. Their inside falls in the masked hole, so only two concentric outline arcs
show around the window.

### 3.3 Intro timeline (first visit)

| t (s) | What happens |
|------|---------------|
| 0 | `lockScroll()` (overflow hidden, padding-right = scrollbar width, `lenis.stop()`). Hero photo pre-scaled `0.75` (mobile `1.15`), origin *center top*. |
| 0.3 → 1.5 | Text in: script chars (`a`), title and side chars (`h`), caption lines (`p`), logo (`ctn`), progress line drawn (`line`, clip from top). |
| 1.2 → 2.4 | Faint script bg `opacity 0 → .05`, frame `0 → 1` (ease Out). |
| 2.4 → 6.4 | Progress track `yPercent -100 → 0`, **4 s, loaderEase**. |
| 6.4 → 7.9 | **Arch rises:** `--arch-w 24vw → 36vw`, `--arch-y 104vh → 15vh`, 1.5 s **InOut** (mobile 40vw → 50vw). |
| 7.75 → 10.15 | **Dive:** `--arch-w → 125vw`, `--arch-y → -100vh`, 2.4 s **diveIn** (starts at `<90%` of the rise). |
| 7.75 → 9.25 | Hero photo `scale 0.75 → 1`, 1.5 s InOut. **This is the "header image coming down" effect.** |
| ≈8.35 | `initPageTransitions()`: page scripts start, so hero text begins its reveal while the arch is still diving. |
| 10.15 | `unlockScroll()`, preloader `display:none`. |

**Short version** (repeat visit): text hidden, and the bg / frame fade runs together with the arch rise.
It totals about 3.5 s.

---

## 4. Page transitions (Barba)

```
beforeLeave → animateVisibleElements(container, "hide")   // only elements in viewport
leave       → container opacity → 0, durM .8, ease In
afterLeave  → scrollToTop, kill all ScrollTriggers, destroy local Lenis, remove old container
beforeEnter → new container opacity 0, initScripts(), initAllParallax(), ScrollTrigger.refresh
enter       → container opacity → 1, durM .8, ease InOut
afterEnter  → re-init Webflow
```

The new page's text reveals fire from its ScrollTriggers (`top bottom`, so everything in view
fires at once with the 0.3 s delay) while the container fades in.

---

## 5. Text animation primitives

Every element is tagged with `data-scroll-reveal="<type>"` (scroll-triggered) or
`data-part="<type>"` (driven by a parent timeline). Each primitive has three modes:
`initial` (set the hidden state), `reveal` and `hide`.

| Type | Split | Reveal (from → to) | Reveal timing | Hide (to) |
|------|-------|--------------------|---------------|-----------|
| **`h`** headings | words + chars | `opacity 0, yPercent 50, rotateY 90` → `1, 0, 0` | durL 1.2, **stagger .05/char**, ease Out, delay .3 + i·.1 | `opacity 0, yPercent -50, rotateY -90`, durS .4, stagger .025, In |
| **`a`** script accent | chars | `opacity 0, rotateX 90, x 10rem` (origin *center bottom*) → `1, 0, 0` | durL, **stagger .1/char**, Out | `rotateX -90, x -10rem` (origin *center top*), durS, In |
| **`p`** paragraphs / labels | lines + words, **mask: lines** | `yPercent 110 → 0` | durL, **stagger .1/line**, Out | `yPercent -110`, durS, In |
| **`ctn`** any block | none | `opacity 0, y 3.333rem` (mobile 11.54rem) → `1, 0` | durL, stagger .1, Out | `opacity 0`, durS, In |
| **`line`** dividers | none | `clip-path inset(0 0 100% 0) → inset(0)` (draws downward) | durL, stagger .1, Out | `inset(100% 0 0 0)` |
| **`slide`** images | none | wrapper `polygon(100% 0,100% 0,101% 100%,125% 100%) → full rect`, child `scale 1.5, xPercent 25 → 1, 0` | durL, InOut | wipes left, child `scale 1.5, xPercent -25` |

Notes:
* `rotateY` has **no perspective**, so it reads as a horizontal squash and unfold, not true 3D.
* Script (`.a1/.a2`) chars get `padding: 32px 160px; margin: -32px -160px` so swashes never clip.
* `.split-line, .split-word, .split-char { display:inline-block; will-change:transform }`.
* Elements start `visibility:hidden` (`[data-prevent-flicker]`) until JS sets the initial state.

### Scroll wiring

```js
ScrollTrigger.create({ trigger: wrapper, start: "top bottom", once: true,
                       onEnter: () => primitive(items, "reveal") })
```

* Items are grouped under the nearest `[data-scroll-reveal="w"]`, so one trigger reveals a
  whole group with the per-item `.1` offsets.
* Inside the horizontal section, the trigger uses `containerAnimation` and `start: "left bottom"`.
* `[data-reveal-first]`: in repeated lists, only the first item's children animate.

---

## 6. Parallax family (`initAllParallax`)

| Attribute | Tween | Trigger |
|-----------|-------|---------|
| `[data-parallax="img"]` | `yPercent -15 → 15` | wrapper `top bottom`, scrub .5 |
| `[data-parallax="img-in"]` | `yPercent -20 → 0` | `top bottom` → `bottom bottom`, scrub |
| `[data-parallax="img-out"]` | `yPercent 0 → 20` | `bottom bottom` → `bottom top`, scrub .5 |
| `[data-parallax="ctn-down"]` | `yPercent -10 → 10` | `top 125%` → `bottom -25%`, scrub .5 |
| `[data-parallax="ctn-up"]` | `yPercent 10 → -10` | same |

The wrapper is `[data-parallax="w"]`; `data-mob="off"` / `data-desk="off"` switch it off per breakpoint.
Every image tween adds `translateZ(10)` to force a GPU layer.

---

## 7. Home page, section by section

The page is 24,500 px tall at 1440×900. Each item below gives *what you see*, then *how it is built*.

### 7.1 Hero (`.hero-scroll-area`, height = 4×100vh + 50rem + 100vh)
* **See:** a full-bleed villa photo. Centred `ERA / RESIDENCE` (h1, 192px condensed caps) with the
  script *Estepona* rotated −12° and overlapping it. A row below reads `A PLACE · [by day - by night] ·
  TO RETURN TO`, with a circular "View available apartments" button lower down and pulsing map pins.
* **Build:** `.hero-w` is `position: sticky; top:0; height:100vh`. `.hero-w_bg` is absolute,
  full-width and taller than the viewport (image `h-auto`). The scrubbed timeline runs over the
  whole area (`top top → bottom bottom`):
  ```js
  tl.fromTo(heroText, {y:0}, {y: -(1.25*bgH - innerHeight), ease:"Ease", duration:.6})
    .fromTo(heroBg,   {y:0}, {y: -(bgH - innerHeight),      ease:"Ease", duration:.6}, "<")
    .fromTo(heroBg,   {scale:1}, {scale:2, transformOrigin:"50% 75%", ease:"In", duration:.6}, "-=0.2")
  ```
  Mobile skips the drift and only zooms. The day/night tabs cross-fade a second image (opacity, durM InOut).
* Gradients over the photo: from the top (100vh) and from the bottom (6×) keep the white type readable.

### 7.2 Arch intro (`section.arch`, powder blue `#b5cedb`)
* **See:** a giant semicircle rises over the zooming hero. *THREE REASONS TO CHOOSE ERA* is set
  around its curve, then `COSTA [emblem] DEL SOL`, a vertical hairline, and the caption.
* **Build:** `border-top-left/right-radius: 50rem`, plus `margin-top: calc((50rem + 100vh) * -1)`
  so it overlaps the sticky hero. The curved title is an SVG `<textPath>`, scrubbed over the
  section's full pass:
  `gsap.fromTo("[data-circle-text]", {wordSpacing:"0rem"}, {wordSpacing:"10rem", ease:"none"})`.
  As a result the words spread apart along the arc while it rises.

### 7.3 Benefits (`data-snap`)
* **See:** *REAL-LIFE LOCATION* fills the width (fit-text), with an auto-playing image slider
  (6 s, progress bar, `1 ── 2`) and a centred paragraph.
* **Build:** `fitText()` sets the font size to parent width ÷ text width. The slider runs the `slide`
  primitive on images and `h`/`p`/`ctn` hide→reveal on text (prev hides at durS, next reveals
  after durM). The `data-snap` section snaps into place (desktop): 40 ms after scrolling stops, the
  section with >50% visibility is scrolled to (`duration durL, ease "Ease"`).

### 7.4 Quote over image
* Full-bleed photo; the quote (h5 caps, light) bottom-right, revealed with `h`.

### 7.5 Horizontal scroll (`.loc-scroll-area`, `data-scroll-horizontal`)
* **See:** *THE CONCEPT* statement → the track slides left: *THE COAST YOU [script yours] THIS YEAR*,
  a circular CTA, *BETWEEN MARBELLA AND ESTEPONA* with copy, and an SVG route map with pins.
* **Build (desktop only):**
  ```js
  area.style.height = track.scrollWidth + "px"
  const tween = gsap.to(track, { x: -(track.scrollWidth - area.offsetWidth), ease:"horScroll",
      scrollTrigger:{ trigger: area, start:"2.5% top", end:"97.5% bottom", scrub:.25 } })
  area._horizontalTween = tween      // used by containerAnimation for reveals inside
  gsap.fromTo(titleLines, { xPercent: gsap.utils.wrap([-5, 25, -15]) },
                          { xPercent: gsap.utils.wrap([5, -25, 25]), ease:"none", scrub:.25 })
  ```
  Decorative bougainvillea moves with `xPercent 0 → -25`. The route image reveals with
  `clip-path inset(0 100% 0 0) → inset(0)`, 2.4 s, Out, delay durM, via `containerAnimation`.

### 7.6 Location band (`.loc-w`, plum)
* Aerial photo, `scale 1.15 → 1` (origin *center bottom*), scrub .25, as the band enters.

### 7.7 Apartment types (`data-snap`)
* Tabbed: typology triggers swap content with the `slide` wipe plus `h/p/ctn` hide→reveal. A highlight
  bar glides to the active tab (`x/width`, durM InOut).

### 7.8 Info: *Residences range from 104 to 244 sq.m…*
* Centred display statement (`h`), flowers parallaxing (`ctn-down/up`).

### 7.9 Amenities zoom (`.amen-scroll-area`, ~3.3 screens)
* **See:** night photo with an amenity list (active item white, others at 20%), a quote, and *Book a call now*.
* **Build:** sticky screen; the scrubbed timeline (`top top → bottom bottom`) is
  `cms scale 1 → 2 (In)` with `wrapper opacity 1 → 0 (In)` at the same time. Hover on the list dims siblings
  (`[data-hover-group]:has(:hover) [data-hover-item]:not(:hover){opacity:.2}`).

### 7.10 Interior (`section.arch`, paper)
* **See:** a second arch rises over the faded amenities: *THE SPACE TO [script Live in]*, then images and copy.

### 7.11 Architecture split (`.arch-scroll-area`, desktop)
* **See:** *ARCHITECTURE* in huge white type, clipped inside a photo, splits into two image halves
  that slide apart and zoom.
* **Build:** two layers, each with a 10-point `clip-path: polygon(...)` describing a frame with a
  rectangular hole. They tween to wider holes, then the intro block scales `1 → 1.84` while the photo
  scales `.75 → 1`. Text reveals at `30% top`; the image drifts `yPercent 0 → 25` from `55% top`.

### 7.12 Other: developer / sales logos, `p` reveals.

### 7.13 CTA → footer (the closing move)
* **See:** *PERFECT SEA VIEWS / F R O M  R O O F T O P  T E R R A C E S* over a full-bleed
  terrace photo with a circle button. As you scroll, the photo shrinks into a framed card while
  the plum footer (huge phone number, address, legal) fades up.
* **Build:**
  ```js
  // .footer-w has a negative margin-top, and .footer-w_bg (plum, 200vh) sits *above* it at z-index -1
  gsap.timeline({ scrollTrigger:{ trigger: footer, start:"top 30%", end:"bottom bottom", scrub:.5,
      onEnter: () => reveal(h,p,ctn), onLeaveBack: () => hide(h,p,ctn) }})
    .fromTo("[data-footer-clip]", {clipPath:"inset(0% 0% 0% 0%)"},
                                  {clipPath:"inset(8% 22% 8% 22%)", ease:"none"}, 0)   // mobile 4% 32%
    .fromTo(".footer-s", {opacity:0, scale:.75}, {opacity:1, scale:1, ease:"none"}, 0)
  ```
  The fixed "SCROLL ↓" cue fades out as the footer arrives.

---

## 8. Fixed UI (on every page)

| Element | Behaviour |
|---------|-----------|
| **Logo** (top-left, 136px) | Emblem plus a ring of text (`ERA · RESIDENCE · …`). The ring **rotates continuously** at 30°/s on `gsap.ticker`. On wheel scroll its speed becomes `dir × (30 + 10·|lenis.velocity|)` (tweened .3 s), then eases back to 30·dir after 100 ms idle. Scrolling up reverses the spin. |
| **Nav** (top-right) | `SELECT / AN APARTMENT` in display type with each line underlined, then `BOOK A CALL`, `CONTACT` as tiny letter-spaced caps. |
| **Scroll bar** (left, desktop) | 1px track, 1px fill (`--progress`) and a 2-digit counter `00 → 100` that follows the thumb. The thumb is draggable (`lenis.scrollTo(p, {duration:3.2})`). |
| **SCROLL ↓** (bottom-left, rotated −90°) | Fades out over the footer. The footer has its own "TO TOP ↑". |
| **Breadcrumb** (inner pages, bottom-left, vertical) | `HOME / CONTACT`, with the current item highlighted. |
| **Theme switching** | Each fixed element gets `theme_on-light|dark|color` from the section under its **centre point** (`[data-bg]` + ScrollTrigger `top top+=<el centre>`). Colour comes from CSS variables, so a class swap re-themes it. |

---

## 9. Hover and interaction catalogue

| Name | Effect |
|------|--------|
| `hover-nav-item` | Two stacked copies of the label, each char masked. On hover, copy 1 chars go `yPercent 0 → -100, opacity → 0` and copy 2 chars go `100 → 0`. Stagger is proportional to each char's x position (`2×stagger` across the word), durM, ease Ease. |
| `hover-link` | The underline (one `.link_line` per text line) collapses `scaleX 1 → 0` (origin right). Chars flip out (`rotateY -90, x .4em, yPercent -25`) and a second copy flips in (`rotateY 90 → 0, x -.4em → 0`, delay .2). On leave it re-grows from the left. |
| `hover-btn-circle` | SVG ring (r = 103.5, C ≈ 650). Two arcs with `stroke-dasharray: C·4.17% C`; on hover they tween to `C/2 C` (durM InOut) and reverse on leave. |
| `data-magnetic-btn` | Follows the cursor: `x = (relX − .5) × strength/16 em` (strength 25), power4.out 1.6 s. The inner label follows at 2 s. On leave: elastic.out(1, .3), 1.6 s. Desktop only. |
| `hover-btn` (CSS) | Fill rises from the bottom as `inset` and `border-radius 100% → 0%`, text colour inverts, durM InOut. |
| `hover-img-card` | Image `scale 1 → 1.15` (durL, ease-out). |
| `hover-card` (apartment card) | Hidden `h/p/line` parts reveal on mouseenter and hide on leave. Shadow fades in over 1.6 s, `z-index 10`. |
| `data-hover-group` | Siblings dim to `opacity .2` while one is hovered. |
| Social icons | `scale 1.25`. |
| Map pins | Pulse rings `width/height a → 1.6a, opacity 1 → 0`, durL, stagger .2, repeat −1. The plus icon rotates −90° in and −180° out. |
| Credits (Lottie) | Hover scrubs the Lottie to 50%, leave plays it to the end. |

---

## 10. Modals and components

* **Book a call** modal: the container flips in from above. `scale 0, rotateX -90, yPercent -100,
  rotate -25` → `1, 0, 0, 0` (durL Out, `transformPerspective 1000`). Close throws it down
  (`rotateX 90, yPercent 200, rotate 25`, durM In). Overlay fades. Esc closes it.
* **Menu** (mobile): plum, re-themes the fixed UI to dark, icon bars rotate ±45°, then a/h/p/ctn reveal.
* **Tip sheet** (mobile): slides up `yPercent 125 → 0`.
* **Floating tips** (desktop): a card follows the cursor (`duration 2.4, power3`) and flips side near edges.
* **Accordion:** `height 0 ↔ auto` (durL Out), plus icon −45°, `p/ctn` reveal.
* **Tabs:** `slide` wipe of images plus `h/p/ctn` hide → reveal. Highlight bar slides.
* **Slider:** autoplay 6 s with a progress `width 0 → 100%`, paused by an IntersectionObserver and on `visibilitychange`.
* **Lightbox:** opens with `opacity 0 → 1` and the image `scale .5 → 1`. Next/prev throws the image `xPercent ±125` and brings the new one in from the other side. Click zooms to cover width, and mouse-y pans the image (lerp .08). Pinch-zoom on mobile.
* **Filter / sort** (apartments): list fades out, re-orders, then `opacity 0, y 10rem → 1, 0` (durL Out). The count tweens numerically. URL params sync via `history.replaceState`.

---

## 11. Other pages

### `/apartments`
* Header: `APARTMENTS` (h1 `h`) with a giant `25` count on the right and a bougainvillea corner image (`ctn-down`).
* Filter bar (Typology, Bedrooms, Sort, Reset), a dropdown `opacity/scale 1.1 → 1/y 32px → 0`.
* Card grid of floor plans; benefit cards are interleaved into the grid by a layout routine.
  Cards use `hover-card` reveals.

### `/apartments/011` (detail)
* `NO. 011` heading, floor plans (lightbox with zoom), spec list (`3`, `132 M²`…) in display numerals,
  Info/Benefits tabs, `SUBMIT A REQUEST` and `PDF` pill buttons, a compass, then the amenities block
  and "Similar options".
* Parallax `img-in` on gallery images, `line` reveals on the spec dividers.

### `/contact`
* Powder-blue page: `CONTACT US` h1, three info columns (Write us / Sales office + Location / Talk to us),
  an illustrated SVG map with a `SALES OFFICE · DAILY 09:00 – 21:00` pin (CSS `clip-path` tail),
  then the same CTA → footer close.

All pages share the header, fixed scroll UI, the CTA → footer clip, and the transition.

---

## 12. Visual language

| Token | Value |
|-------|-------|
| Plum (dark / preloader / footer) | `#340c24` |
| Navy (ink) | `#17233b` |
| Paper | `#f3f3ec` |
| Powder sky (arch sections) | `#b5cedb` |
| Blush | `#f8bbcb` |
| Type scale | h1 192px · h2 136 · h3 96 · h4 63 · h5 40 · h6 28 (on a 1440 artboard, all fluid), line-height ~0.88, tracking −0.024em |
| Labels | `l1` 11px bold caps, +0.048em; `l2` 9px bold caps, +0.32em; `c1` 25px display, **+0.8em** (very spaced) |
| Grid | 10 columns, 16px gap, 48px side offsets, a "cell" = 96px (v) / 136px (h) |
| Imagery | Sunlit renders, bougainvillea cut-outs as corner decorations, arches everywhere |

Character: **one condensed didone display face, set huge and all caps**, paired with a looping script
accent that is rotated −12° and overlaps it. Labels are tiny wide-tracked caps. Lots of centring and air.

---

## 13. Mobile differences (< 992px)

* The hero has no drift (zoom only), the start scale for the intro photo is `1.15`, and the arch is `40vw → 50vw`.
* No horizontal scroll, architecture split, scroll bar, side labels, snapping or magnetic buttons.
* The `ctn` reveal offset is larger (`11.54rem`), and the footer clip is `inset(4% 32%)`.
* A landscape-phone cover asks the user to rotate.

---

## 14. How this was applied to Toran Foods (`toran-foods/`)

The brand stays Toran Foods / Enaraa: maroon `#38110E`, gold `#A08550`, olive `#483B11`, ivory paper,
Cormorant Garamond plus Pinyon Script. Copy is unchanged. Only the motion system and the layout
rhythm follow ERA.

| ERA move | Toran implementation | Where |
|----------|----------------------|-------|
| Motion tokens and CustomEases | `D.s/.m/.l`, `STAGGER`, `DELAY`, eases `Out/In/InOut/Ease/diveIn/horScroll/loaderEase` | `src/lib/motion.js` (top) |
| Lenis config | duration 1.2, same expo easing, `touchMultiplier 2` | `useLenis()` |
| Preloader with arch mask | `<Preloader>`: maroon overlay, the same 4-layer mask driven by `--arch-w/--arch-y`, two outline rings, chamfered gold frame, faint script watermark, Enaraa icon, `TORAN / FOODS` with script *welcome*, progress line. Full intro once per session, short arch on repeats, skipped under reduced motion. | `src/components/Preloader.jsx`, `.pre*` CSS, `public/brand/arch.svg` |
| Hero photo settles `.75 → 1` | Preloader scales `[data-hero-intro]` during the dive | Home hero |
| Sticky hero drift + zoom | `[data-hero-scroll]` area (300vh) with a sticky pin; content moves 1.25× faster than the photo, which then scales `1 → 2` | `heroScroll()`, `.hhero*` |
| Rising arch with circular text | `.arch` section (50vw top radius, `-100vh` overlap). *One family · Many tables* on an SVG textPath; `word-spacing 0 → 10rem` scrub | `ArchText` in `ui.jsx`, `archText()` |
| Text "coming up" | `<Lines>` pre-splits chars (React-owned, no SplitText DOM mutation). Normal lines use the `h` flip, script lines (`~`) use the `a` roll. `<Words>` masks each word and rises line by line (`p`). `data-fade` uses `ctn`, `data-stagger` gives children `ctn` with stagger .1, and `data-line-draw` uses `line`. | `ui.jsx`, `reveals()` |
| Scroll wiring | One ScrollTrigger per group, `start "top 95%"`, `once`, delay .3. Inside the horizontal track it uses `containerAnimation`. | `reveals()` |
| Horizontal scroll | Home "Where you'll find us": intro panel with drifting title lines, then the 3 venture tiles and a closing panel. Desktop only; stacks on mobile. | `<HScroll>`, `hscroll()` |
| Zoom-out hand-off | Home "Nights worth remembering": pinned dark photo section scales `1 → 2` and fades while the founder arch rises over it | `[data-zoom-area]`, `zoomArea()` |
| CTA → footer clip | `<CtaPanel>` is now a full-bleed photo. As the footer arrives it clips to `inset(8% 22%)` over maroon, while footer content fades and scales `.75 → 1`. | `footerReveal()`, `.cta*`, `.foot` |
| Page transitions | Internal link clicks are intercepted: visible text hides (`h/a/p/ctn` hide), the page fades out (durM In), then the route changes and the new page fades in (durM InOut) and reveals | `App.jsx` (`usePageTransitions`) |
| Rotating ring logo | Enaraa icon inside an SVG ring of text. Spins 30°/s and speeds up and reverses with scroll velocity and direction. | `Nav.jsx` `<RingLogo>` |
| Nav layout | Top-right: *Reserve / a table* in display type with per-line underline, then tiny caps links with the char-roll hover (`hover-nav-item`) | `Nav.jsx`, `<RollText>` |
| Scroll progress + cue | Left rail: hairline track and fill, `00–100` counter, rotated "Scroll ↓" (desktop) | `Nav.jsx` |
| Breadcrumb | Vertical `Home / Page` at the hero's bottom-left on inner pages | `PageHero` |
| Circle button | `<CircleBtn>`: SVG ring with two arcs whose dash grows from 4.17% to 50% on hover (pure CSS), magnetic | `ui.jsx`, `.cbtn*` |
| Magnetic | ERA formula (em-based, power4.out 1.6 s, elastic.out(1,.3) return) | `magnets()` |
| Parallax | Existing numeric `data-parallax` kept. Image heroes add `img-out` drift. | `parallax()` |

**Left out on purpose:**

* Section snapping, because it fights users on a content site.
* The cookie bar, because there's no tracking.
* The architecture polygon split, because it relies on bespoke art.
* The Lottie credit.
* Day/night tabs.

These can be added later from §7 and §9.

**Tuning knobs:** all durations and eases sit at the top of `src/lib/motion.js`. The preloader
length is `INTRO.progress` (4 s, as in ERA). Lower it if the client finds the first-visit intro long.
