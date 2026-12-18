import { useLayoutEffect, useRef, useState } from "react";
import { gsap, D, INTRO, reduced, isDesk, lockScroll, unlockScroll, finishIntro, play } from "../lib/motion";
import { brand } from "../content";

/* ==========================================================================
   Preloader — ERA-RESIDENCE-MOTION-STUDY.md §3
   An ivory sheet with an arch-shaped window cut out of it (CSS mask:
   three solid strips + /brand/arch.svg). The window rises from below the
   fold, widens, then dives up and out past the top edge, so the page
   underneath is revealed through the arch. First visit in a session gets the
   full version with type and a progress line; later visits only the arch.
   ========================================================================== */

// read once per page load (outside React, so StrictMode's double effects
// can't flip it half-way through)
const KEY = "tf-visited";
let firstVisit = true;
try {
  firstVisit = !sessionStorage.getItem(KEY);
  sessionStorage.setItem(KEY, "1");
} catch {
  /* private mode — always the full intro */
}
if (reduced) finishIntro();

export default function Preloader() {
  const root = useRef(null);
  const [done, setDone] = useState(reduced);

  useLayoutEffect(() => {
    if (done) return;
    const el = root.current;
    const q = gsap.utils.selector(el);
    const desk = isDesk();
    const hero = document.querySelector("[data-hero-intro]");
    let started = false;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lockScroll();

    const ctx = gsap.context(() => {
      gsap.set(el, { "--arch-w": desk ? "24vw" : "40vw", "--arch-y": "104vh" });
      if (hero) gsap.set(hero, { scale: desk ? 0.75 : 1.15, transformOrigin: "center top" });

      const text = {
        a: q("[data-pre-a]"),
        h: q("[data-pre-h]"),
        p: q("[data-pre-p]"),
        ctn: q("[data-pre-ctn]"),
        line: q("[data-pre-line]"),
      };
      Object.entries(text).forEach(([t, els]) => play(t, els, "initial"));
      gsap.set(q(".pre__bg"), { opacity: 0 });
      gsap.set(q(".pre__frame"), { opacity: 0 });
      gsap.set(q(".pre__bar i"), { yPercent: -100 });

      const tl = gsap.timeline({
        onComplete: () => {
          unlockScroll();
          setDone(true);
        },
      });

      if (firstVisit) {
        tl.add(() => Object.entries(text).forEach(([t, els]) => play(t, els, "reveal", 0)))
          .to(q(".pre__bg"), { opacity: 0.06, duration: D.l, ease: "Out" }, D.l)
          .to(q(".pre__frame"), { opacity: 1, duration: D.l, ease: "Out" }, "<")
          .to(q(".pre__bar i"), { yPercent: 0, duration: INTRO.progress, ease: "loaderEase" }, "<")
          .add(() => Object.entries(text).forEach(([t, els]) => t !== "line" && play(t, els, "hide", 0)), ">-0.3");
      } else {
        tl.to(q(".pre__bg"), { opacity: 0.06, duration: D.l, ease: "Out" });
      }

      // the arch rises from below the fold and widens…
      tl.to(el, {
        "--arch-w": desk ? "36vw" : "50vw",
        "--arch-y": "15vh",
        duration: 1.5,
        ease: "InOut",
      }, firstVisit ? ">" : 0);

      // …then dives: grows past the screen edges and lifts off the top
      tl.to(el, {
        "--arch-w": "125vw",
        "--arch-y": "-100vh",
        duration: 2.4,
        ease: "diveIn",
        onUpdate() {
          // let the page start its own reveals a quarter of the way in
          if (!started && this.progress() > 0.25) {
            started = true;
            finishIntro();
          }
        },
      }, "<90%");
      if (hero) tl.to(hero, { scale: 1, duration: 1.5, ease: "InOut" }, "<");
    }, el);

    return () => {
      ctx.revert();
      unlockScroll();
    };
  }, [done]);

  if (done) return null;

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__mask">
        <span className="pre__ring is-1"></span>
        <span className="pre__ring is-2"></span>

        <span className="pre__bg">welcome</span>
        <span className="pre__frame"><i></i></span>

        <div className="pre__content">
          <img className="pre__icon" data-pre-ctn src="/brand/enaraa-icon-gold-maroon.svg" alt="" width="66" height="78" />
          <div className="pre__row">
            <span className="pre__side" data-pre-a><Split text="Restaurants" /></span>
            <div className="pre__title">
              <span className="pre__h" data-pre-h><Split text="Toran" /></span>
              <span className="pre__script" data-pre-a><Split text="welcome" /></span>
              <span className="pre__h" data-pre-h><Split text="Foods" /></span>
            </div>
            <span className="pre__side" data-pre-a><Split text="Catering" /></span>
          </div>
          <span className="pre__rule" data-pre-line></span>
          <p className="pre__cap" data-pre-p>
            <span className="wm"><span className="w">{brand.legal}</span></span>
          </p>
          <p className="pre__cap pre__cap--sub" data-pre-p>
            {"A welcome at every door.".split(" ").map((w, i) => (
              <span key={i}>
                <span className="wm"><span className="w">{w}</span></span>{" "}
              </span>
            ))}
          </p>
        </div>

        <span className="pre__bar"><i></i></span>
      </div>
    </div>
  );
}

function Split({ text }) {
  return (
    <span className="wd">
      {[...text].map((c, i) => (
        <span key={i} className="ch">{c}</span>
      ))}
    </span>
  );
}
