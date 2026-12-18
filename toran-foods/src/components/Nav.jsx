import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, brand, logos } from "../content";
import { gsap, getLenis, reduced } from "../lib/motion";
import { Arrow, RollText } from "./ui";

/* Ring logo: the Enaraa mark inside a ring of text that turns slowly, and
   faster — in the scroll's direction — while the page is moving (ERA §8). */
function RingLogo({ onClick }) {
  const ring = useRef(null);
  useEffect(() => {
    if (reduced) return;
    let rot = 0;
    let speed = 30; // degrees per second
    const tick = (_, dt) => {
      const l = getLenis();
      const v = l ? l.velocity : 0;
      const dir = l && l.direction < 0 ? -1 : 1;
      const target = dir * (30 + Math.min(Math.abs(v), 40) * 10);
      speed += (target - speed) * 0.08;
      rot = (rot + (speed * dt) / 1000) % 360;
      if (ring.current) ring.current.style.transform = `rotate(${rot}deg)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <Link to="/" className="ringlogo" onClick={onClick} aria-label="Toran Foods, home">
      <svg ref={ring} className="ringlogo__ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="ringlogo-path" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
        </defs>
        <text>
          <textPath href="#ringlogo-path" textLength="250">TORAN FOODS · A WELCOME AT EVERY DOOR · </textPath>
        </text>
      </svg>
      <img className="ringlogo__mark ringlogo__mark--light" src="/brand/enaraa-icon-gold-maroon.svg" alt="" width="66" height="78" />
      <img className="ringlogo__mark ringlogo__mark--dark" src="/brand/enaraa-icon-gold-olive.svg" alt="" width="66" height="78" />
    </Link>
  );
}

/** Wordmark, kept for places that want the full Enaraa logo. */
export function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label="Enaraa by Toran Foods, home">
      <img className="logo__img logo__img--light" src={logos.enaraa.goldMaroon} alt="" width="128" height="60" />
      <img className="logo__img logo__img--dark" src={logos.enaraa.goldOlive} alt="" width="128" height="60" />
    </Link>
  );
}

/* Left rail: scroll progress 00–100 and a turned "Scroll" cue. Written
   straight to the DOM on scroll — no React re-render per frame. */
function Rail() {
  const num = useRef(null);
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (num.current) num.current.textContent = String(Math.round(p * 100)).padStart(2, "0");
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      // step aside at the very bottom so it never sits on the footer text
      bar.current?.closest(".rail")?.classList.toggle("is-end", max - window.scrollY < 140);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(paint));
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="rail" aria-hidden="true">
      <span className="rail__num" ref={num}>00</span>
      <span className="rail__track"><i ref={bar}></i></span>
      <span className="rail__cue">Scroll <Arrow /></span>
    </div>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();

  // close the menu on route change (derived during render, no effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("is-menu-open", open);
    const l = getLenis();
    if (l) {
      if (open) l.stop();
      else l.start();
    }
  }, [open]);

  // the link stack hides while scrolling down, returns on the way up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={"nav" + (hidden && !open ? " is-hidden" : "")}>
        <RingLogo onClick={() => setOpen(false)} />

        <div className="nav__right">
          <Link to="/reserve" className="nav__reserve">
            <span>Reserve</span>
            <span>a table</span>
          </Link>
          <nav className="nav__links" aria-label="Primary">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/restaurants"}>
                <RollText text={n.label} />
              </NavLink>
            ))}
          </nav>
        </div>

        <button
          className="nav__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i></i>
          <i></i>
        </button>
      </header>

      <Rail />

      <div className={"menu" + (open ? " is-open" : "")} aria-hidden={!open}>
        <nav className="menu__list" aria-label="Mobile">
          {[{ to: "/", label: "Home" }, ...nav, { to: "/reserve", label: "Reserve" }].map((n, i) => (
            <Link key={n.to} to={n.to} className="menu__item" style={{ "--i": i }} tabIndex={open ? 0 : -1}>
              <span>{n.label}</span>
              <Arrow />
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={brand.phoneHref} tabIndex={open ? 0 : -1}>{brand.phone}</a>
          <Link to="/feedback" tabIndex={open ? 0 : -1}>Leave feedback</Link>
        </div>
      </div>
    </>
  );
}
