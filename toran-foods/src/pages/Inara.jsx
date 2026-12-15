import { useEffect, useState } from "react";
import { PageHero, SecHead, Btn, Arrow, Img, Words, Marquee } from "../components/ui";
import { Form } from "../components/Form";
import { inara, img } from "../content";
import { getLenis } from "../lib/motion";
import { reserveFields } from "./Reserve";

export default function Inara() {
  const [box, setBox] = useState(null); // { photos, i }

  return (
    <>
      <PageHero
        eyebrow="Restaurant by Toran Foods · Now open"
        title={["Inara"]}
        image={img.interior2}
        text={inara.intro}
      >
        <div className="hero__actions">
          <Btn href="#reserve" onClick={(e) => jump(e, "#reserve")} arrow>Reserve a table</Btn>
          <Btn href="#events" variant="ghost" onClick={(e) => jump(e, "#events")}>Upcoming events</Btn>
        </div>
      </PageHero>

      {/* info bar */}
      <section className="infobar">
        <div className="wrap infobar__grid" data-stagger>
          <div><em>Hours</em><span>{inara.hours}</span></div>
          <div><em>Address</em><span>{inara.address}</span></div>
          <div><em>Call to reserve</em><a href={inara.phoneHref}>{inara.phone}</a></div>
          <div>
            <em>Location</em>
            <a href={inara.mapHref} target="_blank" rel="noreferrer" className="link-arrow">
              Get directions <Arrow up />
            </a>
          </div>
        </div>
      </section>

      {/* ============================ GALLERY ============================ */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            n="01"
            eyebrow="The room & the plate"
            title={["A look", "~inside"]}
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
          />
          <div className="mosaic" data-stagger>
            {inara.gallery.map((p, i) => (
              <button key={i} className={"mosaic__item m" + i} onClick={() => setBox({ photos: inara.gallery, i })} aria-label={`Open photo ${i + 1}`}>
                <Img src={p} alt="" w={i === 0 ? 1200 : 800} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ RESERVE ============================ */}
      <section className="sec reserve-block" id="reserve">
        <div className="wrap reserve-block__grid">
          <div className="reserve-block__side">
            <SecHead n="02" split={false} eyebrow="Reserve" title={["Book your", "~table"]} />
            <Words className="body" text="Reserve online and we'll confirm by phone, or call the restaurant and book in seconds." />
            <a href={inara.phoneHref} className="callcard" data-fade>
              <em>Prefer to call?</em>
              <strong>{inara.phone}</strong>
              <span className="link-arrow">Tap to call <Arrow /></span>
            </a>
          </div>
          <div data-fade>
            <Form
              className="form--card"
              fields={reserveFields(true)}
              submit="Request reservation"
              success={{ title: "Request received", text: "We'll call you shortly to confirm your table at Inara." }}
            />
          </div>
        </div>
      </section>

      {/* ============================ EVENTS ============================ */}
      <section className="sec" id="events">
        <div className="wrap">
          <SecHead
            n="03"
            eyebrow="Upcoming events"
            title={["What's on", "~at Inara"]}
            text="Book your tickets through the link on each event. Dates and line-ups are announced here first."
          />
          <ul className="events" data-stagger>
            {inara.upcoming.map((ev, i) => (
              <li key={i} className="event">
                <div className="event__date">
                  <strong>{ev.date}</strong>
                  <span>{ev.day}</span>
                </div>
                <div className="event__body">
                  <h3>{ev.title}</h3>
                  <span>{ev.meta}</span>
                </div>
                <a href={ev.ticketHref} className="btn btn--ghost event__cta" target="_blank" rel="noreferrer">
                  <span>Book tickets</span>
                  <Arrow up />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee words={inara.glimpses.map((g) => g.title).concat(["Past events", "Glimpses"])} />

      {/* ============================ GLIMPSES ============================ */}
      <section className="sec glimpses" id="glimpses" data-dark>
        <div className="wrap">
          {inara.glimpses.map((g) => (
            <div key={g.title}>
              <SecHead n="04" light eyebrow={`Glimpses · ${g.when}`} title={[g.title.split(" ")[0], "~" + g.title.split(" ").slice(1).join(" ")]} text={g.text} />
              <div className="hscroll" data-stagger>
                {g.photos.map((p, i) => (
                  <button key={i} className="hscroll__item" onClick={() => setBox({ photos: g.photos, i })} aria-label={`${g.title} photo ${i + 1}`}>
                    <Img src={p} alt="" w={800} />
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
              <p className="hscroll__hint" data-fade>Scroll sideways · tap to enlarge</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ LOCATION ============================ */}
      <section className="sec">
        <div className="wrap location">
          <div className="location__copy">
            <SecHead n="05" split={false} eyebrow="Find us" title={["Getting", "~here"]} />
            <dl className="location__list" data-stagger>
              <div><dt>Address</dt><dd>{inara.address}</dd></div>
              <div><dt>Hours</dt><dd>{inara.hours}</dd></div>
              <div><dt>Phone</dt><dd><a href={inara.phoneHref}>{inara.phone}</a></dd></div>
            </dl>
            <div className="hero__actions" data-fade>
              <Btn href={inara.mapHref} target="_blank" rel="noreferrer" arrow>Open in Google Maps</Btn>
              {inara.orderHref ? (
                <Btn href={inara.orderHref} variant="ghost">Order online</Btn>
              ) : (
                <span className="btn btn--soon" aria-disabled="true"><span>Order online · Soon</span></span>
              )}
            </div>
          </div>
          <a className="mapcard" href={inara.mapHref} target="_blank" rel="noreferrer" data-fade aria-label="Open Inara in Google Maps">
            <div className="mapcard__grid" aria-hidden="true"></div>
            <span className="mapcard__road r1"></span>
            <span className="mapcard__road r2"></span>
            <span className="mapcard__road r3"></span>
            <span className="mapcard__pin"><b></b>Inara</span>
            <span className="mapcard__cta">Get directions <Arrow up /></span>
          </a>
        </div>
      </section>

      {box && <Lightbox {...box} onClose={() => setBox(null)} />}
    </>
  );
}

function jump(e, sel) {
  e.preventDefault();
  const el = document.querySelector(sel);
  const l = getLenis();
  if (l) l.scrollTo(el, { offset: -80, duration: 1.4 });
  else el?.scrollIntoView({ behavior: "smooth" });
}

function Lightbox({ photos, i: start, onClose }) {
  const [i, setI] = useState(start);
  const n = photos.length;
  useEffect(() => {
    const l = getLenis();
    l?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      l?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [n, onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <img src={photos[i].replace(/w=\d+/, "w=2000")} alt="" onClick={(e) => e.stopPropagation()} />
      <button className="lightbox__close" onClick={onClose} aria-label="Close">×</button>
      <button className="lightbox__nav prev" onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n); }} aria-label="Previous">‹</button>
      <button className="lightbox__nav next" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n); }} aria-label="Next">›</button>
      <span className="lightbox__count">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
    </div>
  );
}
