/* ==========================================================================
   Motion layer - Lenis + GSAP (ScrollTrigger, CustomEase)
   Modelled on era-residence.com - see ../../../ERA-RESIDENCE-MOTION-STUDY.md
   React owns the DOM, so nothing here mutates markup: text is pre-split by
   <Lines>, <Chars> and <Words> (ui.jsx) and this file only animates.
   ========================================================================== */
import { useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, CustomEase);

/* ------------------------------------------------------------- tokens -- */
export const D = { s: 0.4, m: 0.8, l: 1.2 }; // hide · hover/fade · reveal
export const STAGGER = 0.1;
export const DELAY = 0.3; // every reveal waits this long (ERA delayReveal)
export const BP = 992; // desktop breakpoint for pinned / horizontal scenes
export const INTRO = { progress: 4 }; // preloader progress-line length (s)

CustomEase.create("Out", "0.25,1,0.5,1");
CustomEase.create("In", "0.5,0,0.75,0");
CustomEase.create("InOut", "0.75,0,0.25,1");
CustomEase.create("Ease", "0.25,0.1,0.25,1");
CustomEase.create("diveIn", "0.6,0,0,1");
CustomEase.create("horScroll", "0.25,0,0.75,1");
CustomEase.create(
  "loaderEase",
  "M0,0,C0,0,0.13,0.34,0.238,0.442,0.305,0.506,0.322,0.514,0.396,0.54,0.478,0.568,0.468,0.56,0.522,0.584,0.572,0.606,0.61,0.719,0.714,0.826,0.798,0.912,1,1,1,1"
);

export const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouch =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: none), (max-width: 1024px)").matches;

export const isDesk = () => window.innerWidth >= BP;

/* ------------------------------------------------------------- Lenis -- */
let lenis = null;
let locked = false;
export const getLenis = () => lenis;

export function useLenis() {
  useEffect(() => {
    if (reduced) return;
    lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    if (locked) lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}

export function lockScroll() {
  const de = document.documentElement;
  const sb = window.innerWidth - de.clientWidth;
  de.style.setProperty("--sbw", sb + "px");
  document.body.style.paddingRight = sb + "px";
  de.style.overflow = "hidden";
  locked = true;
  lenis?.stop();
}

export function unlockScroll() {
  const de = document.documentElement;
  de.style.removeProperty("--sbw");
  document.body.style.paddingRight = "";
  de.style.overflow = "";
  locked = false;
  lenis?.start();
}

export function scrollToTop() {
  window.scrollTo(0, 0);
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
}

export function scrollToEl(sel) {
  const el = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4, force: true });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

/* ------------------------------------------------- intro (preloader) -- */
/* Page reveals wait for this. The preloader resolves it as its arch starts
   to dive, so the hero type comes up while the window is still opening. */
let introResolve;
export const introDone = new Promise((r) => (introResolve = r));
export const finishIntro = () => introResolve();

/* ----------------------------------------------------------- fitText -- */
export function fitText(el) {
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
  if (ratio) el.style.fontSize = (avail / ratio) * 0.99 + "px";
}
export const fitAll = () => document.querySelectorAll("[data-fit]").forEach(fitText);

const fontsReady = () =>
  document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

/* ===================================================================
   TEXT PRIMITIVES (ERA §5) - each takes (el, mode, delay)
   mode: "initial" (hidden state) | "reveal" | "hide"
   =================================================================== */
const chars = (el) => el.querySelectorAll(".ch");

const PRIM = {
  /* headings: chars unfold sideways and rise */
  h(el, mode, delay) {
    const c = chars(el);
    if (!c.length) return;
    if (mode === "initial") gsap.set(c, { opacity: 0, yPercent: 50, rotateY: 90 });
    else if (mode === "reveal")
      gsap.fromTo(c, { opacity: 0, yPercent: 50, rotateY: 90 }, {
        opacity: 1, yPercent: 0, rotateY: 0,
        duration: D.l, delay, stagger: STAGGER * 0.5, ease: "Out", overwrite: true,
      });
    else
      gsap.to(c, {
        opacity: 0, yPercent: -50, rotateY: -90,
        duration: D.s, delay, stagger: STAGGER * 0.25, ease: "In", overwrite: true,
      });
  },

  /* script accents: chars roll up from the baseline, sliding in from the right */
  a(el, mode, delay) {
    const c = chars(el);
    if (!c.length) return;
    if (mode === "initial")
      gsap.set(c, { opacity: 0, rotateX: 90, x: "10rem", transformOrigin: "center bottom" });
    else if (mode === "reveal")
      gsap.fromTo(c, { opacity: 0, rotateX: 90, x: "10rem", transformOrigin: "center bottom" }, {
        opacity: 1, rotateX: 0, x: "0rem",
        duration: D.l, delay, stagger: STAGGER, ease: "Out", overwrite: true,
      });
    else
      gsap.to(c, {
        opacity: 0, rotateX: -90, x: "-10rem", transformOrigin: "center top",
        duration: D.s, delay, stagger: STAGGER * 0.5, ease: "In", overwrite: true,
      });
  },

  /* paragraphs: each masked word rises; words on the same line move together */
  p(el, mode, delay) {
    const w = [...el.querySelectorAll(".w")];
    if (!w.length) return;
    if (mode === "initial") return gsap.set(w, { yPercent: 110 });
    const line = lineIndex(w);
    if (mode === "reveal")
      gsap.fromTo(w, { yPercent: 110 }, {
        yPercent: 0, duration: D.l, delay, ease: "Out", overwrite: true,
        stagger: (i) => line[i] * STAGGER,
      });
    else
      gsap.to(w, {
        yPercent: -110, duration: D.s, delay, ease: "In", overwrite: true,
        stagger: (i) => line[i] * STAGGER * 0.5,
      });
  },

  /* any block: fade + rise */
  ctn(el, mode, delay) {
    const y = isDesk() ? "3.333rem" : "2.5rem";
    if (mode === "initial") gsap.set(el, { opacity: 0, y });
    else if (mode === "reveal")
      gsap.fromTo(el, { opacity: 0, y }, { opacity: 1, y: "0rem", duration: D.l, delay, ease: "Out", overwrite: true });
    else gsap.to(el, { opacity: 0, duration: D.s, delay, ease: "In", overwrite: true });
  },

  /* hairlines: draw downward */
  line(el, mode, delay) {
    if (mode === "initial") gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)" });
    else if (mode === "reveal")
      gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: D.l, delay, ease: "Out", overwrite: true,
      });
    else gsap.to(el, { clipPath: "inset(100% 0% 0% 0%)", duration: D.s, delay, ease: "In", overwrite: true });
  },

  /* images: angled wipe from the right while the photo settles from 1.5× */
  slide(el, mode, delay) {
    const pic = el.firstElementChild;
    const from = { clipPath: "polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)" };
    if (mode === "initial") {
      gsap.set(el, from);
      if (pic) gsap.set(pic, { scale: 1.5, xPercent: 25 });
    } else if (mode === "reveal") {
      gsap.fromTo(el, from, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: D.l, delay, ease: "InOut", overwrite: true,
      });
      if (pic) gsap.fromTo(pic, { scale: 1.5, xPercent: 25 }, { scale: 1, xPercent: 0, duration: D.l, delay, ease: "InOut", overwrite: true });
    } else gsap.to(el, { opacity: 0, duration: D.s, delay, ease: "In", overwrite: true });
  },
};

/** Line number of each word, from its rendered position. */
function lineIndex(words) {
  const tops = words.map((w) => Math.round((w.parentElement || w).offsetTop));
  const uniq = [...new Set(tops)].sort((a, b) => a - b);
  return tops.map((t) => uniq.findIndex((u) => Math.abs(u - t) < 3));
}

/** Run one primitive over a list of elements (each one `STAGGER` later). */
export function play(type, els, mode, delay = DELAY) {
  const fn = PRIM[type];
  const list = (els && els.length !== undefined ? [...els] : [els]).filter(Boolean);
  list.forEach((el, i) => fn(el, mode, delay + (mode === "initial" ? 0 : i * STAGGER)));
}

/* ------------------------------------------------- reveal groups -- */
/* A group is one ScrollTrigger; its units reveal one after another.
 *  [data-lines]      <Lines>: each .line is an "h" unit (or "a" if script)
 *  [data-chars]      <Chars>: one "h" unit, or "a" when data-chars="a"
 *  [data-words]      <Words>: one "p" unit
 *  [data-fade]       one "ctn" unit
 *  [data-stagger]    each child a "ctn" unit
 *  [data-line-draw]  one "line" unit
 *  [data-slide]      one "slide" unit (wrapper > img)                     */
const GROUPS = "[data-lines],[data-chars],[data-words],[data-fade],[data-stagger],[data-line-draw],[data-slide]";

function unitsOf(g) {
  if (g.hasAttribute("data-lines"))
    return [...g.querySelectorAll(".line")].map((l) => [l.classList.contains("line--alt") ? "a" : "h", l]);
  if (g.hasAttribute("data-chars")) return [[g.dataset.chars === "a" ? "a" : "h", g]];
  if (g.hasAttribute("data-words")) return [["p", g]];
  if (g.hasAttribute("data-fade")) return [["ctn", g]];
  if (g.hasAttribute("data-stagger")) return [...g.children].map((c) => ["ctn", c]);
  if (g.hasAttribute("data-line-draw")) return [["line", g]];
  if (g.hasAttribute("data-slide")) return [["slide", g]];
  return [];
}

function runUnits(units, mode, delay = DELAY) {
  units.forEach(([type, el], i) => PRIM[type](el, mode, delay + (mode === "initial" ? 0 : i * STAGGER)));
}

/** Hidden state for every group - runs before first paint. */
function prepare(scope) {
  gsap.utils.toArray(GROUPS, scope).forEach((g) => {
    g._units = unitsOf(g);
    runUnits(g._units, "initial");
  });
  const media = gsap.utils.toArray("[data-hero-media]", scope);
  if (media.length) gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)" });
  const leaves = gsap.utils.toArray("[data-garland] > *", scope);
  if (leaves.length) gsap.set(leaves, { scaleY: 0 });
}

/** One trigger per group: fires as soon as its top enters the viewport. */
function wireReveals(scope) {
  gsap.utils.toArray(GROUPS, scope).forEach((g) => {
    if (!g._units?.length) return;
    // inside a horizontal track: use its tween as the clock, unless the
    // group is already on screen when the track is at rest
    const area = g.closest("[data-hscroll]");
    const tween = area?._tween;
    const offstage = tween && g.getBoundingClientRect().left > window.innerWidth;
    // inside a sticky hero: reveal at a set point of the hero's own scroll
    const late = isDesk() && g.closest("[data-late]");
    const where = offstage
      ? { trigger: g, containerAnimation: tween, start: "left 92%" }
      : late
        ? { trigger: late.closest("[data-hero-scroll]") || late, start: late.dataset.late }
        : { trigger: g, start: "top 95%" };
    // fire once. end "max" keeps it active below the start, so a page that
    // loads already scrolled past a group still reveals it.
    ScrollTrigger.create({
      ...where,
      ...(offstage ? {} : { end: "max" }),
      onEnter: (self) => {
        runUnits(g._units, "reveal");
        self.kill();
      },
    });
  });
}

/** Page leave: hide whatever is on screen (ERA animateVisibleElements). */
function hideVisible(scope) {
  const vh = window.innerHeight;
  gsap.utils.toArray(GROUPS, scope).forEach((g) => {
    if (!g._units?.length) return;
    const r = g.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) runUnits(g._units, "hide", 0);
  });
}

export function leavePage(scope) {
  if (reduced || !scope) return Promise.resolve();
  hideVisible(scope);
  return new Promise((resolve) =>
    gsap.to(scope, { opacity: 0, duration: D.m, ease: "In", onComplete: resolve })
  );
}

/* ===================================================================
   PAGE WIRING
   =================================================================== */
let lastKey = null;

/**
 * Wires every motion primitive inside `scopeRef`. Re-runs per page mount
 * and reverts cleanly on unmount (gsap.context).
 */
export function useReveals(scopeRef, key) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    let cancelled = false;
    const cleanups = [];
    const entering = lastKey !== null && lastKey !== key; // a route change, not first load
    lastKey = key;

    document.body.classList.remove("nav-dark");
    const ctx = gsap.context(() => {
      if (reduced) return;
      prepare(scope);
      if (entering) gsap.fromTo(scope, { opacity: 0 }, { opacity: 1, duration: D.m, ease: "InOut" });
    }, scope);

    Promise.all([fontsReady(), introDone]).then(() => {
      if (cancelled) return;
      fitAll();
      ctx.add(() => {
        navDark(scope);
        if (reduced) return;
        heroScroll(scope);
        heroMedia(scope);
        archText(scope);
        garland(scope);
        cleanups.push(hscroll(scope));
        zoomArea(scope);
        footerReveal(scope);
        wireReveals(scope);
        scrub(scope);
        expand(scope);
        parallax(scope);
        cleanups.push(marquee(scope));
        cleanups.push(...magnets(scope));
      });
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn && fn());
      ctx.revert();
      document.body.classList.remove("nav-dark");
    };
  }, [scopeRef, key]);
}

/* ===================================================================
   SCROLL SCENES
   =================================================================== */

/* ERA §7.1 - sticky hero: type drifts up 1.25× faster than the photo,
   then the photo zooms 1 → 2 while the next (arch) section rises over it */
function heroScroll(scope) {
  scope.querySelectorAll("[data-hero-scroll]").forEach((area) => {
    const bg = area.querySelector("[data-hero-bg]");
    const content = area.querySelector("[data-hero-content]");
    if (!bg) return;
    const desk = isDesk();
    const tl = gsap.timeline({
      scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
    });
    if (desk && content)
      tl.fromTo(content, { y: 0 }, { y: () => -(1.25 * bg.offsetHeight - window.innerHeight), ease: "Ease", duration: 0.6 })
        .fromTo(bg, { y: 0 }, { y: () => -(bg.offsetHeight - window.innerHeight), ease: "Ease", duration: 0.6 }, "<");
    tl.fromTo(bg, { scale: 1 }, { scale: 2, transformOrigin: "50% 75%", ease: "In", duration: 0.6 }, desk ? "-=0.2" : 0);
  });
}

/* image page-headers: photo wipes up into place, then drifts as you leave */
function heroMedia(scope) {
  scope.querySelectorAll("[data-hero-media]").forEach((m) => {
    const pic = m.querySelector("img");
    gsap.fromTo(m, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: D.l * 1.4, ease: "InOut" });
    if (pic) {
      gsap.fromTo(pic, { scale: 1.3 }, { scale: 1.08, duration: D.l * 1.6, ease: "InOut" });
      gsap.fromTo(pic, { yPercent: 0 }, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: m.parentElement, start: "top top", end: "bottom top", scrub: 0.5 },
      });
    }
  });
}

/* ERA §7.2 - words spread apart as the house section rises */
function archText(scope) {
  scope.querySelectorAll("[data-arch-head]").forEach((head) => {
    const t = head.querySelectorAll("[data-arch-text]");
    if (!t.length) return;
    gsap.fromTo(t, { wordSpacing: "0rem" }, {
      wordSpacing: isDesk() ? "7rem" : "0.9rem", ease: "none",
      scrollTrigger: { trigger: head, start: "top bottom", end: "bottom top", scrub: true },
    });
  });
}

/* The toran on a rising section: leaves and marigolds drop from the lintel,
   middle first, with a springy settle (ui.jsx <Garland>). end "max" so a page
   loaded below the section still shows it. */
function garland(scope) {
  scope.querySelectorAll("[data-garland]").forEach((g) => {
    const items = g.children;
    const tl = gsap.to(items, {
      scaleY: 1, paused: true, duration: 1.4, ease: "elastic.out(1, 0.5)",
      stagger: { each: 0.035, from: "center" },
    });
    ScrollTrigger.create({
      trigger: g.parentElement, start: "top 80%", end: "max",
      onEnter: (self) => {
        tl.play();
        self.kill();
      },
    });
  });
}

/* ERA §7.5 - vertical scroll drives a horizontal track (desktop only) */
function hscroll(scope) {
  if (!isDesk()) return null;
  const offs = [];
  scope.querySelectorAll("[data-hscroll]").forEach((area) => {
    const pin = area.querySelector("[data-hscroll-pin]");
    const track = area.querySelector("[data-hscroll-track]");
    if (!pin || !track) return;
    const dist = () => Math.max(0, track.scrollWidth - pin.clientWidth);
    const size = () => (area.style.height = dist() + window.innerHeight + "px");
    size();
    ScrollTrigger.addEventListener("refreshInit", size);
    offs.push(() => {
      ScrollTrigger.removeEventListener("refreshInit", size);
      area.style.height = "";
    });

    const st = { trigger: area, start: "top top", end: "bottom bottom", scrub: 0.25, invalidateOnRefresh: true };
    const tween = gsap.to(track, { x: () => -dist(), ease: "horScroll", scrollTrigger: st });
    area._tween = tween;

    // title lines drift against each other
    const lines = area.querySelectorAll("[data-drift] .line");
    if (lines.length)
      gsap.fromTo(lines, { xPercent: gsap.utils.wrap([-5, 25, -15]) }, {
        xPercent: gsap.utils.wrap([5, -25, 25]), ease: "none",
        scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: 0.25 },
      });

    // images inside the track wipe open from the left as they arrive
    area.querySelectorAll("[data-hclip]").forEach((el) =>
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: D.l * 2, ease: "Out", delay: D.m,
        scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 95%", once: true },
      })
    );
  });
  return () => offs.forEach((f) => f());
}

/* ERA §7.9 - pinned section zooms 1 → 2 and fades as the next arch rises */
function zoomArea(scope) {
  scope.querySelectorAll("[data-zoom-area]").forEach((area) => {
    const media = area.querySelector("[data-zoom-media]");
    const fade = area.querySelector("[data-zoom-fade]");
    if (!media || !fade) return;
    gsap.timeline({ scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true } })
      .fromTo(media, { scale: 1 }, { scale: 2, ease: "In" })
      .fromTo(fade, { opacity: 1 }, { opacity: 0, ease: "In" }, "<");
  });
}

/* ERA §7.13 - the last CTA photo shrinks into a framed card while the
   footer fades and scales up beneath it */
function footerReveal(scope) {
  // the CTA (200vh, sticky photo) closes into a framed card over its last screen
  const clip = scope.querySelector("[data-foot-clip]");
  const cta = clip?.closest("[data-cta]");
  if (clip && cta)
    gsap.fromTo(clip, { clipPath: "inset(0% 0% 0% 0%)" }, {
      clipPath: isDesk() ? "inset(8% 22% 8% 22%)" : "inset(4% 6% 4% 6%)",
      ease: "none",
      scrollTrigger: { trigger: cta, start: "top top", end: "bottom bottom", scrub: 0.5 },
    });
  const copy = clip?.querySelector(".cta__inner");
  if (copy && cta)
    gsap.fromTo(copy, { scale: 1 }, {
      scale: isDesk() ? 0.72 : 0.9, ease: "none",
      scrollTrigger: { trigger: cta, start: "top top", end: "bottom bottom", scrub: 0.5 },
    });
  // …and the footer content grows in beneath it
  const foot = scope.querySelector("[data-foot]");
  const inner = foot?.querySelector("[data-foot-inner]");
  if (inner)
    gsap.fromTo(inner, { opacity: 0, scale: 0.75 }, {
      opacity: 1, scale: 1, ease: "none",
      scrollTrigger: { trigger: foot, start: "top bottom", end: () => (foot.offsetHeight > window.innerHeight * 0.9 ? "top top" : "bottom bottom"), scrub: 0.5, invalidateOnRefresh: true },
    });
}

/* ---------------------------------------------------- legacy scenes -- */
function scrub(scope) {
  gsap.utils.toArray("[data-scrub]", scope).forEach((el) => {
    gsap.to(el.querySelectorAll(".w"), {
      opacity: 1,
      ease: "none",
      stagger: 1,
      scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: 0.6 },
    });
  });
}

function expand(scope) {
  gsap.utils.toArray("[data-expand]", scope).forEach((el) => {
    const pic = el.querySelector("img");
    gsap.fromTo(
      el,
      { clipPath: "inset(14% 12% 14% 12% round 28px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "top 15%", scrub: 0.6 },
      }
    );
    if (pic)
      gsap.fromTo(pic, { scale: 1.25 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
  });
}

/* ERA §6 - image drifts inside its frame (numeric = amount in %) */
function parallax(scope) {
  gsap.utils.toArray("[data-parallax]", scope).forEach((el) => {
    const amt = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(
      el,
      { yPercent: -amt, scale: 1 + amt / 50 },
      {
        yPercent: amt,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 },
      }
    );
  });
}

function marquee(scope) {
  const offs = [];
  scope.querySelectorAll("[data-marquee]").forEach((m) => {
    const track = m.querySelector(".marquee__track");
    const set = m.querySelector(".marquee__set");
    if (!track || !set) return;
    const width = set.getBoundingClientRect().width;
    const dir = m.dataset.marquee === "reverse" ? 1 : -1;
    const tween = gsap.to(track, {
      x: dir * width,
      duration: 26,
      ease: "none",
      repeat: -1,
      modifiers: { x: (x) => ((parseFloat(x) % width) - (dir > 0 ? width : 0)) + "px" },
    });
    const l = getLenis();
    if (l) {
      const onScroll = ({ velocity }) => {
        const v = Math.min(5, 1 + Math.abs(velocity) * 0.15);
        gsap.to(tween, { timeScale: (velocity < 0 ? -1 : 1) * v, duration: 0.3, overwrite: true });
      };
      l.on("scroll", onScroll);
      offs.push(() => l.off("scroll", onScroll));
    }
  });
  return () => offs.forEach((f) => f());
}

/* ERA §9 - magnetic pull in em (strength 25), elastic return */
function magnets(scope) {
  if (isTouch || !isDesk()) return [];
  return [...scope.querySelectorAll("[data-magnet]")].map((el) => {
    const inner = el.querySelectorAll("[data-magnet-inner]");
    const k = (parseFloat(el.dataset.magnet) || 25) / 16;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const rx = (e.clientX - r.left) / r.width - 0.5;
      const ry = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { x: rx * k + "em", y: ry * k + "em", ease: "power4.out", duration: 1.6 });
      inner.forEach((i) => gsap.to(i, { x: rx * k + "em", y: ry * k + "em", ease: "power4.out", duration: 2 }));
    };
    const leave = () => {
      gsap.to(el, { x: 0, y: 0, ease: "elastic.out(1, 0.3)", duration: 1.6 });
      inner.forEach((i) => gsap.to(i, { x: 0, y: 0, ease: "elastic.out(1, 0.3)", duration: 1.6 }));
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  });
}

/* Fixed UI flips to light-on-dark over [data-dark]. Stateless: on every
   toggle the class is recomputed from all the dark triggers, so a doubled or
   missed callback can never leave it stuck. [data-dark-overlap] areas end one
   screen early, because the next section slides up over their last 100vh. */
function navDark(scope) {
  const sts = [];
  const sync = () => document.body.classList.toggle("nav-dark", sts.some((s) => s.isActive && s.trigger?.isConnected));
  scope.querySelectorAll("[data-dark]").forEach((sec) => {
    const over = sec.hasAttribute("data-dark-overlap");
    sts.push(
      ScrollTrigger.create({
        trigger: sec,
        start: "top top+=40",
        end: () => `bottom top+=${40 + (over ? window.innerHeight : 0)}`,
        invalidateOnRefresh: true,
        onToggle: sync,
        onRefresh: sync,
      })
    );
  });
  sync();
}

/* resize → refit + refresh (debounced) */
export function useGlobalResize() {
  useEffect(() => {
    let t;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        fitAll();
        ScrollTrigger.refresh();
      }, 250);
    };
    const onLoad = () => {
      fitAll();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
    };
  }, []);
}

export { gsap, ScrollTrigger };
