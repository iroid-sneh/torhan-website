import { Link, useLocation } from "react-router-dom";
import { img as photos } from "../content";

/* --------------------------------------------------------------- text -- */
/* All splitting happens here, in React, so GSAP never mutates the DOM.
   Screen readers get the plain string through aria-label on the parent;
   the split spans are aria-hidden. */

/** Words → .wd (no-wrap) → .ch per character. */
export function Chars({ text }) {
  const words = text.split(/(\s+)/);
  return words.map((w, i) =>
    /^\s+$/.test(w) ? " " : w ? (
      <span key={i} className="wd" aria-hidden="true">
        {[...w].map((c, j) => (
          <span key={j} className="ch">{c}</span>
        ))}
      </span>
    ) : null
  );
}

/** Display lines. `lines` = array of strings; one starting with "~" is the
 *  script accent line. Normal lines unfold char by char (ERA "h"), the script
 *  line rolls up from its baseline (ERA "a"). Group = [data-lines]. */
export function Lines({ lines, as: Tag = "span", className = "", reveal = true, ...rest }) {
  const label = lines.map((l) => (l.startsWith("~") ? l.slice(1) : l)).join(" ");
  return (
    <Tag className={className} {...(reveal ? { "data-lines": "" } : {})} {...rest}>
      <span className="sr">{label}</span>
      {lines.map((l, i) => {
        const alt = l.startsWith("~");
        return (
          <span key={i} className={"line" + (alt ? " line--alt" : "")} aria-hidden="true">
            <i><Chars text={alt ? l.slice(1) : l} /></i>
          </span>
        );
      })}
    </Tag>
  );
}

/** Paragraph pre-split into masked words (.wm > .w). Words on the same
 *  rendered line rise together, lines one after another (ERA "p").
 *  mode "scrub" = plain .w spans whose opacity follows the scroll. */
export function Words({ text, as: Tag = "p", className = "", mode = "words", ...rest }) {
  const parts = text.split(/(\s+)/);
  if (mode === "scrub" || mode === "none")
    return (
      <Tag className={className} {...(mode === "scrub" ? { "data-scrub": "" } : {})} {...rest}>
        {parts.map((p, i) => (/^\s+$/.test(p) ? " " : p ? <span key={i} className="w">{p}</span> : null))}
      </Tag>
    );
  return (
    <Tag className={className} data-words="" {...rest}>
      <span className="sr">{text}</span>
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? " " : p ? (
          <span key={i} className="wm" aria-hidden="true"><span className="w">{p}</span></span>
        ) : null
      )}
    </Tag>
  );
}

export function Eyebrow({ n, children, light }) {
  return (
    <span className={"eyebrow" + (light ? " eyebrow--light" : "")} data-fade>
      {n && <>[ {n} ]&nbsp;&nbsp;</>}
      {children}
    </span>
  );
}

/** Split section header: display left, paragraph right (playbook §6.3). */
export function SecHead({ n, eyebrow, title, text, light, split = true, children }) {
  return (
    <div className={"sec-head" + (split ? " sec-head--split" : "")}>
      <div>
        <Eyebrow n={n} light={light}>{eyebrow}</Eyebrow>
        <Lines as="h2" className="h2" lines={title} />
      </div>
      {(text || children) && (
        <div className="sec-head__side">
          {text && <Words className="sec-head__p" text={text} />}
          {children}
        </div>
      )}
    </div>
  );
}

/** Hover roll: two copies of the label; on hover each char slides up one
 *  line, staggered (ERA nav items). Pure CSS - see .roll in global.css. */
export function RollText({ text }) {
  const row = (hidden) => (
    <span className="roll__row" aria-hidden={hidden || undefined}>
      {[...text].map((c, i) => (
        <span key={i} className="roll__ch" style={{ "--i": i }}>{c === " " ? " " : c}</span>
      ))}
    </span>
  );
  return (
    <span className="roll">
      <span className="sr">{text}</span>
      {row(true)}
      {row(true)}
    </span>
  );
}

/* ------------------------------------------------------------ buttons -- */
export function Btn({ to, href, variant = "solid", children, arrow, ...rest }) {
  const cls = `btn btn--${variant}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} data-magnet {...rest}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} data-magnet {...rest}>
        {inner}
      </a>
    );
  return (
    <button className={cls} data-magnet {...rest}>
      {inner}
    </button>
  );
}

/** Round outline button. Two short arcs sit on the ring; on hover they grow
 *  until they close the circle (ERA circle button, stroke-dasharray). */
export function CircleBtn({ to, href, children, light, className = "", ...rest }) {
  const cls = "cbtn" + (light ? " cbtn--light" : "") + (className ? " " + className : "");
  const inner = (
    <>
      <svg className="cbtn__svg" viewBox="0 0 210 210" aria-hidden="true">
        <circle className="cbtn__base" cx="105" cy="105" r="103.5" />
        <circle className="cbtn__arc" cx="105" cy="105" r="103.5" />
      </svg>
      <span className="cbtn__label" data-magnet-inner>
        {children}
        <Arrow />
      </span>
    </>
  );
  if (to) return <Link to={to} className={cls} data-magnet {...rest}>{inner}</Link>;
  return <a href={href} className={cls} data-magnet {...rest}>{inner}</a>;
}

export function Arrow({ up }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"
      style={up ? { transform: "rotate(-45deg)" } : undefined}>
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------ garland -- */
/** A toran hung along the top edge of a rising section: a lintel with mango
 *  leaves and marigolds that drop into place, deepest in the middle, then
 *  sway (motion.js garland(); CSS .garland). Replaces the round arch top. */
const GARLAND_N = 25;
export function Garland() {
  const mid = (GARLAND_N - 1) / 2;
  return (
    <div className="garland" data-garland aria-hidden="true">
      {Array.from({ length: GARLAND_N }, (_, i) => {
        const d = Math.abs(i - mid) / mid; // 0 centre → 1 ends
        const leaf = i % 2 === 0;
        return (
          <span
            key={i}
            className={"garland__i" + (leaf ? " is-leaf" : " is-bloom") + (i === mid ? " is-centre" : "")}
            style={{ "--i": i, "--sag": (1 - d * d).toFixed(3) }}
          >
            <span className="garland__swing">
              <i className="garland__thread"></i>
              {leaf ? (
                <svg viewBox="0 0 20 46">
                  <path className="garland__leaf" d="M10 0C17.5 10 17.5 27 10 46 2.5 27 2.5 10 10 0z" />
                  <path className="garland__vein" d="M10 6v34" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20">
                  <circle className="garland__bloom" cx="10" cy="10" r="9" />
                  <circle className="garland__petals" cx="10" cy="10" r="6.4" />
                  <circle className="garland__heart" cx="10" cy="10" r="2.6" />
                </svg>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------- media -- */
const markLoaded = (e) => e.currentTarget.classList.add("is-loaded");
const loadedRef = (el) => {
  if (el && el.complete && el.naturalWidth) el.classList.add("is-loaded");
};

/** `w` re-requests the Unsplash stand-in at a size suited to its slot. */
export function Img({ src, alt = "", className = "", parallax, eager, w, ...rest }) {
  const url = w ? src.replace(/w=\d+/, "w=" + w) : src;
  return (
    <div className={"media " + className} {...rest}>
      <img
        ref={loadedRef}
        src={url}
        alt={alt}
        onLoad={markLoaded}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(parallax ? { "data-parallax": parallax } : {})}
      />
    </div>
  );
}

/* ------------------------------------------------------------ marquee -- */
function MarqueeSet({ words }) {
  return (
    <div className="marquee__set" aria-hidden="true">
      {words.map((w, i) => (
        <span key={i}>
          {w}
          <i>✺</i>
        </span>
      ))}
    </div>
  );
}

export function Marquee({ words, reverse, tone = "ink" }) {
  return (
    <section className={`marquee marquee--${tone}`} data-marquee={reverse ? "reverse" : ""} {...(tone === "ink" ? { "data-dark": "" } : {})}>
      <div className="marquee__track">
        <MarqueeSet words={words} />
        <MarqueeSet words={words} />
        <MarqueeSet words={words} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------- numbered rows -- */
export function Rows({ items, onPick }) {
  return (
    <ul className="rows" data-stagger>
      {items.map((it, i) => (
        <li key={i} className="row" onClick={onPick ? () => onPick(it) : undefined}>
          <span className="row__num">{String(i + 1).padStart(2, "0")}</span>
          <div className="row__body">
            <h3 className="row__title">{it.title}</h3>
            {it.text && <p className="row__text">{it.text}</p>}
          </div>
          <span className="row__meta">{it.meta}</span>
          <span className="row__arrow"><Arrow /></span>
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------------------------------- page header -- */
/** Vertical breadcrumb on the left edge of inner page headers (ERA). */
function Crumbs({ current }) {
  const { pathname } = useLocation();
  const trail = [{ to: "/", label: "Home" }];
  if (pathname.startsWith("/restaurants/")) trail.push({ to: "/restaurants", label: "Restaurants" });
  return (
    <nav className="crumbs" aria-label="Breadcrumb" data-fade>
      {trail.map((c) => (
        <span key={c.to}><Link to={c.to}>{c.label}</Link><i>/</i></span>
      ))}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

/** Centred inner-page header. `logo` (an image URL) replaces the text title
 *  for brand pages; `image` makes it a full-bleed photo header. */
export function PageHero({ eyebrow, title, text, image, logo, children }) {
  const current = title.map((l) => l.replace(/^~/, "")).join(" ");
  return (
    <section className={"phero" + (image ? " phero--img" : "")} {...(image ? { "data-dark": "" } : {})}>
      {image && (
        <div className="phero__media" data-hero-media>
          <img src={image} alt="" loading="eager" />
        </div>
      )}
      <Crumbs current={current} />
      <div className="phero__inner">
        <span className="phero__eyebrow" data-fade>{eyebrow}</span>
        {logo ? (
          <h1 className="phero__logo" data-fade>
            <img src={logo} alt={title.join(" ")} width="760" height="356" />
          </h1>
        ) : (
          <Lines as="h1" className="phero__title" lines={title} />
        )}
        {text && <Words className="phero__lead" text={text} />}
        {children && <div className="phero__actions" data-fade>{children}</div>}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- CTA panel -- */
/** Closing call to action: a full-bleed photo that shrinks into a framed
 *  card as you scroll on into the footer (ERA §7.13). */
export function CtaPanel({ n, eyebrow = "Reserve", title, text, actions, fine, image = photos.table }) {
  return (
    <section className="cta" data-cta data-dark>
      <div className="cta__sticky">
        <div className="cta__clip" data-foot-clip>
          <img className="cta__img" src={image.replace(/w=\d+/, "w=1800")} alt="" loading="lazy" />
          <div className="cta__inner">
            <Eyebrow n={n} light>{eyebrow}</Eyebrow>
            <Lines as="h2" className="cta__title" lines={title} />
            {text && <Words className="cta__p" text={text} />}
            <div className="cta__actions" data-fade>{actions}</div>
            {fine && <p className="cta__fine" data-fade>{fine}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
