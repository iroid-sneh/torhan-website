import { Link } from "react-router-dom";

/* --------------------------------------------------------------- text -- */
/** Masked lines. `lines` = array of strings; a string starting with "~" is
 *  the italic serif accent line. Animate via [data-lines] or a hero. */
export function Lines({ lines, as: Tag = "span", className = "", reveal = true }) {
  return (
    <Tag className={className} {...(reveal ? { "data-lines": "" } : {})}>
      {lines.map((l, i) => {
        const alt = l.startsWith("~");
        return (
          <span key={i} className={"line" + (alt ? " line--alt" : "")}>
            <i>{alt ? l.slice(1) : l}</i>
          </span>
        );
      })}
    </Tag>
  );
}

/** Words pre-split into .w spans (React-owned, so no DOM mutation). */
export function Words({ text, as: Tag = "p", className = "", mode = "words", ...rest }) {
  const attr = mode === "scrub" ? { "data-scrub": "" } : mode === "hero" ? { "data-hero-words": "" } : mode === "none" ? {} : { "data-words": "" };
  const parts = text.split(/(\s+)/);
  return (
    <Tag className={className} {...attr} {...rest}>
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? " " : p ? <span key={i} className="w">{p}</span> : null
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

export function Arrow({ up }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"
      style={up ? { transform: "rotate(-45deg)" } : undefined}>
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* -------------------------------------------------------------- media -- */
const markLoaded = (e) => e.currentTarget.classList.add("is-loaded");
const loadedRef = (el) => {
  if (el && el.complete && el.naturalWidth) el.classList.add("is-loaded");
};

/** `w` re-requests the Unsplash stand-in at a size suited to its slot. */
export function Img({ src, alt = "", className = "", parallax, eager, w }) {
  const url = w ? src.replace(/w=\d+/, "w=" + w) : src;
  return (
    <div className={"media " + className}>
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
/** `logo` (an image URL) replaces the text title - used for brand pages. */
export function PageHero({ eyebrow, title, text, image, logo, children }) {
  return (
    <section className={"phero" + (image ? " phero--img" : "")} data-hero {...(image ? { "data-dark": "" } : {})}>
      <div className="hero__grid" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <div className="phero__inner">
        <span className="pill" data-hero-pill><span className="pill__dot"></span>{eyebrow}</span>
        {logo ? (
          <h1 className="phero__logo">
            <span className="line">
              <i><img src={logo} alt={title.join(" ")} width="760" height="356" /></i>
            </span>
          </h1>
        ) : (
          <h1 className="phero__title">
            {title.map((l, i) => {
              const alt = l.startsWith("~");
              return (
                <span key={i} className={"line" + (alt ? " line--alt" : "")}>
                  <i>{alt ? l.slice(1) : l}</i>
                </span>
              );
            })}
          </h1>
        )}
        {(text || children) && (
          <div className="phero__bottom">
            {text && <Words className="lead" text={text} mode="hero" />}
            {children && <div data-hero-fade>{children}</div>}
          </div>
        )}
      </div>
      {image && (
        <div className="phero__media" data-hero-media>
          <img src={image} alt="" loading="eager" />
        </div>
      )}
    </section>
  );
}

/* ----------------------------------------------------------- CTA panel -- */
export function CtaPanel({ n, eyebrow = "Reserve", title, text, actions, fine }) {
  return (
    <section className="cta" data-dark>
      <div className="wrap">
        <div className="cta__panel">
          <div className="cta__ring" aria-hidden="true"></div>
          <Eyebrow n={n} light>{eyebrow}</Eyebrow>
          <Lines as="h2" className="cta__title" lines={title} />
          {text && <Words className="cta__p" text={text} />}
          <div className="cta__actions" data-fade>{actions}</div>
          {fine && <p className="cta__fine" data-fade>{fine}</p>}
        </div>
      </div>
    </section>
  );
}
