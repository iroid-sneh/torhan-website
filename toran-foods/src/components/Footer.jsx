import { Link } from "react-router-dom";
import { brand, inara } from "../content";
import { Btn } from "./ui";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="foot" data-dark>
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <p className="foot__lede">
              A family of restaurants and kitchens, <em>hung at the door</em> like a toran — to welcome you in.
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
              <h4>Inara</h4>
              <ul>
                <li><Link to="/restaurants/inara">Visit Inara</Link></li>
                <li><Link to="/restaurants/inara#events">Upcoming events</Link></li>
                <li><Link to="/reserve">Reserve a table</Link></li>
                <li><a href={inara.mapHref} target="_blank" rel="noreferrer">Get directions ↗</a></li>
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

        <div className="foot__big" data-fit aria-hidden="true">Toran Foods</div>

        <div className="foot__bottom">
          <p>© {year} {brand.legal}. All rights reserved.</p>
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
