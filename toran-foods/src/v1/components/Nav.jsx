import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, brand } from "../content";
import ToranMark from "../../ToranMark";
import { getLenis } from "../lib/motion";
import { Arrow } from "./ui";

export function Logo({ onClick }) {
  // Toran Foods LLP is the main brand: its mark + name. Enaraa's own logo
  // stays on the Enaraa page and its tiles.
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label="Toran Foods LLP, home">
      <ToranMark className="logo__mark" />
      <span className="logo__name">
        Toran Foods<small>LLP</small>
      </span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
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

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      setHidden(y > 300 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={"nav" + (stuck ? " is-stuck" : "") + (hidden && !open ? " is-hidden" : "")}>
        <Logo onClick={() => setOpen(false)} />
        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/restaurants"}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/reserve" className="btn btn--pill nav__cta">
          <span>Reserve a table</span>
        </Link>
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
