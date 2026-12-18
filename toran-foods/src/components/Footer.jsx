import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { brand, enaraa } from "../content";
import { Btn, RollText, Arrow } from "./ui";
import { getLenis } from "../lib/motion";

const year = new Date().getFullYear();

/* Hover "lamp": a circle of warm light follows the cursor over the wordmark,
   lighting the letters gold beneath it. */
function useLamp(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.16;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const paint = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
      raf = Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2 ? requestAnimationFrame(paint) : 0;
    };
    const aim = (e) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const enter = (e) => {
      aim(e);
      x = tx; y = ty; // start the light where the cursor came in
      el.classList.add("is-lit");
    };
    const leave = () => el.classList.remove("is-lit");
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", aim);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", aim);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref]);
}

export default function Footer() {
  const bigRef = useRef(null);
  useLamp(bigRef);
  const toTop = () => {
    const l = getLenis();
    if (l) l.scrollTo(0, { duration: 2.4, easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2) });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="foot" data-dark data-foot>
      <div className="wrap" data-foot-inner>
        <div className="foot__top">
          <div className="foot__brand">
            <p className="foot__lede">
              A family of restaurants and kitchens, <em>hung at the door</em> like a toran - to welcome you in.
            </p>
            <div className="foot__actions">
              <Btn to="/reserve" variant="light" arrow>Reserve a table</Btn>
              <Btn to="/feedback" variant="outline">Leave feedback</Btn>
            </div>
          </div>

          <div className="foot__cols">
            <div className="foot__col">
              <h4>Explore</h4>
              <ul>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/restaurants">Restaurant chains</Link></li>
                <li><Link to="/catering">Catering</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            </div>
            <div className="foot__col">
              <h4>Enaraa</h4>
              <ul>
                <li><Link to="/restaurants/enaraa">Visit Enaraa</Link></li>
                <li><Link to="/restaurants/enaraa#events">Upcoming events</Link></li>
                <li><Link to="/reserve">Reserve a table</Link></li>
                <li><a href={enaraa.mapHref} target="_blank" rel="noreferrer">Get directions ↗</a></li>
              </ul>
            </div>
            <div className="foot__col">
              <h4>Contact</h4>
              <ul>
                <li><a href={brand.phoneHref}>{brand.phone}</a></li>
                <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
                <li><Link to="/contact">Contact us</Link></li>
                <li><Link to="/feedback">Leave feedback</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="foot__big" data-fit data-text="Toran Foods" aria-hidden="true" ref={bigRef}>
          Toran Foods
          <span className="foot__lamp"></span>
        </div>

        <div className="foot__bottom">
          <p>© {year} {brand.legal}. All rights reserved.</p>
          <button type="button" className="foot__top-btn" onClick={toTop}>
            <RollText text="To top" /> <Arrow up />
          </button>
          <ul className="foot__social">
            {brand.social.map((s) => (
              <li key={s.label}><a href={s.href}>{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
