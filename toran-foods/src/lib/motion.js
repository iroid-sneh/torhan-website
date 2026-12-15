/* ==========================================================================
   Motion layer — Lenis + GSAP ScrollTrigger (PREMIUM-WEB-PLAYBOOK §7)
   React owns the DOM, so nothing here mutates markup: text is pre-split by
   <Lines> and <Words> components, and this file only animates.
   ========================================================================== */
import { useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouch =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: none), (max-width: 1024px)").matches;

/* ------------------------------------------------------------- Lenis -- */
let lenis = null;
export const getLenis = () => lenis;

export function useLenis() {
  useEffect(() => {
    if (reduced) return;
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.09,
    });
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

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToEl(sel) {
  const el = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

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

/* ------------------------------------------------------------ reveals -- */
const fontsReady = () =>
  document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

/**
 * Wires every motion primitive inside `scopeRef`. Re-runs per page mount and
 * reverts cleanly on unmount (gsap.context).
 *
 *  [data-hero]           hero timeline: .line > i, [data-hero-fade], [data-hero-stagger] > *
 *  [data-lines]          masked line reveal of its .line > i
 *  [data-words]          word stagger of its .w
 *  [data-fade]           fade-up
 *  [data-stagger]        children fade-up in sequence
 *  [data-scrub]          manifesto word wipe (scrubbed)
 *  [data-expand]         image band grows from inset to full-bleed (scrubbed)
 *  [data-parallax]       image drifts inside its frame
 *  [data-marquee]        velocity-reactive marquee
 *  [data-dark]           flips the fixed nav to light-on-dark
 *  [data-magnet]         magnetic hover (desktop)
 */
export function useReveals(scopeRef, key) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    let ctx;
    let cancelled = false;
    const cleanups = [];

    // hide until fonts are ready so nothing flashes in the fallback face
    if (!reduced) gsap.set(scope, { autoAlpha: 0 });

    fontsReady().then(() => {
      if (cancelled) return;
      fitAll();
      ctx = gsap.context(() => {
        gsap.set(scope, { autoAlpha: 1 });
        navDark(scope);
        if (reduced) return;
        heroIn(scope);
        lines(scope);
        words(scope);
        fades(scope);
        scrub(scope);
        expand(scope);
        parallax(scope);
        cleanups.push(marquee(scope));
        cleanups.push(...magnets(scope));
      }, scope);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn && fn());
      if (ctx) ctx.revert();
      document.body.classList.remove("nav-dark");
    };
  }, [scopeRef, key]);
}

function heroIn(scope) {
  scope.querySelectorAll("[data-hero]").forEach((hero) => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
    const pill = hero.querySelectorAll("[data-hero-pill]");
    const lineInners = hero.querySelectorAll(".line > i");
    const wordEls = hero.querySelectorAll("[data-hero-words] .w");
    const fade = hero.querySelectorAll("[data-hero-fade]");
    const stag = hero.querySelectorAll("[data-hero-stagger] > *");
    const grid = hero.querySelectorAll(".hero__grid i");
    const media = hero.querySelectorAll("[data-hero-media]");

    if (grid.length)
      tl.from(grid, { scaleY: 0, transformOrigin: "top", duration: 1.4, stagger: 0.06 }, 0);
    if (media.length)
      tl.from(media, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15, duration: 1.6, ease: "expo.inOut" }, 0);
    if (pill.length) tl.from(pill, { y: 24, autoAlpha: 0, duration: 0.9 }, media.length ? 0.6 : 0);
    if (lineInners.length)
      tl.from(lineInners, { yPercent: 115, duration: 1.35, stagger: 0.09 }, "-=.65");
    if (wordEls.length)
      tl.from(wordEls, { yPercent: 60, autoAlpha: 0, duration: 0.9, stagger: 0.012, ease: "power3.out" }, "-=.95");
    if (fade.length) tl.from(fade, { y: 26, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, "-=.7");
    if (stag.length) tl.from(stag, { x: 22, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, "-=.8");
  });
}

function lines(scope) {
  gsap.utils.toArray("[data-lines]", scope).forEach((el) => {
    gsap.from(el.querySelectorAll(".line > i"), {
      yPercent: 115,
      duration: 1.15,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}

function words(scope) {
  gsap.utils.toArray("[data-words]", scope).forEach((el) => {
    gsap.from(el.querySelectorAll(".w"), {
      yPercent: 70,
      autoAlpha: 0,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.012,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}

function fades(scope) {
  gsap.utils.toArray("[data-fade]", scope).forEach((el) => {
    gsap.from(el, {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
  gsap.utils.toArray("[data-stagger]", scope).forEach((el) => {
    gsap.from(el.children, {
      y: 50,
      autoAlpha: 0,
      duration: 1.05,
      ease: "power3.out",
      stagger: 0.09,
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });
}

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
      gsap.fromTo(
        pic,
        { scale: 1.25 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
  });
}

function parallax(scope) {
  gsap.utils.toArray("[data-parallax]", scope).forEach((el) => {
    const amt = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(
      el,
      { yPercent: -amt, scale: 1 + amt / 50 },
      {
        yPercent: amt,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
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

function magnets(scope) {
  if (isTouch) return [];
  return [...scope.querySelectorAll("[data-magnet]")].map((el) => {
    const move = (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * 0.28,
        y: (e.clientY - (r.top + r.height / 2)) * 0.28,
        duration: 0.6,
        ease: "power3.out",
      });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, .4)" });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  });
}

/* A counter, not a boolean — adjacent dark sections would cancel out (§9 #7). */
function navDark(scope) {
  let count = 0;
  scope.querySelectorAll("[data-dark]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top top+=40",
      end: "bottom top+=40",
      onToggle: (self) => {
        count = Math.max(0, count + (self.isActive ? 1 : -1));
        document.body.classList.toggle("nav-dark", count > 0);
      },
    });
  });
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
