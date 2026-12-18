import { Link } from "react-router-dom";
import { Btn, Lines, Words, SecHead, Eyebrow, Img, Marquee, CtaPanel, Arrow } from "../components/ui";
import { VerticalTiles } from "./Restaurants";
import { brand, img, enaraa, owner, logos, marqueeWords, LOREM_LONG } from "../content";

export default function Home() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="hero" data-hero>
        <div className="hero__grid" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>

        <div className="hero__top">
          <span className="pill" data-hero-pill>
            <span className="pill__dot"></span>
            {brand.legal} · {brand.tagline}
          </span>
        </div>

        <h1 className="hero__title">
          <span className="line"><i>A welcome</i></span>
          <span className="line line--mix"><i>at every <em className="alt">door.</em></i></span>
        </h1>

        <div className="hero__bottom">
          <div>
            <Words
              className="lead"
              mode="hero"
              text="A toran is the garland hung over an Indian doorway to greet guests. Toran Foods carries that welcome into every restaurant, kitchen and celebration we run."
            />
            <div className="hero__actions" data-hero-fade>
              <Btn to="/reserve" arrow>Reserve a table</Btn>
              <Btn to="/restaurants" variant="ghost">Our restaurants</Btn>
            </div>
          </div>
          <ul className="checks" data-hero-stagger>
            <li><b className="dot dot--live"></b>Enaraa - now open</li>
            <li><b className="dot"></b>New outlet - coming soon</li>
            <li><b className="dot"></b>Catering - coming soon</li>
          </ul>
        </div>

        <div className="hero__scroll" data-hero-fade aria-hidden="true"><span>Scroll</span><i></i></div>
      </section>

      <Marquee words={marqueeWords} />

      {/* ============================ INTRO ============================ */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            n="01"
            eyebrow="The house"
            title={["One family.", "Many tables."]}
            text="Toran Foods LLP is the parent house for a growing family of restaurants and a catering kitchen. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          >
            <Link to="/about" className="link-arrow" data-fade>
              Read our story <Arrow />
            </Link>
          </SecHead>
        </div>
      </section>

      {/* ======================= EXPANDING IMAGE ======================= */}
      <section className="expand">
        <div className="expand__frame" data-expand>
          <img src={img.interior} alt="Dining room at Enaraa" loading="lazy" />
          <div className="expand__cap">
            <img className="expand__logo" src={logos.enaraa.goldOlive} alt="Enaraa" width="260" height="122" />
            <span>Restaurant by Toran Foods · Now open</span>
          </div>
        </div>
      </section>

      {/* ========================== VERTICALS ========================== */}
      <section className="sec" id="restaurants">
        <div className="wrap">
          <SecHead
            n="02"
            eyebrow="Restaurant chains"
            title={["Where you'll", "~find us"]}
            text="One restaurant open, one on the way, and a catering kitchen in the making. Each one shares the same welcome."
          />
          <VerticalTiles />
        </div>
      </section>

      {/* ========================== MANIFESTO ========================== */}
      <section className="manifesto">
        <div className="wrap">
          <Eyebrow n="03">Our promise</Eyebrow>
          <Words
            as="p"
            mode="scrub"
            className="manifesto__text"
            text="Every table we set should feel like being welcomed at the door of a home - warm, generous and unhurried. That is the toran we hang at each of our restaurants."
          />
        </div>
      </section>

      {/* ============================ OWNER ============================ */}
      <section className="sec founder">
        <div className="wrap founder__grid">
          <div className="founder__media">
            <Img src={owner.photo} alt={owner.name} parallax="8" className="founder__img" />
            <span className="founder__badge" data-fade>Est. by<br /><b>{owner.name}</b></span>
          </div>
          <div className="founder__copy">
            <Eyebrow n="04">The founder</Eyebrow>
            <Lines as="h2" className="h2" lines={["The person", "~behind the door"]} />
            <Words as="blockquote" className="founder__quote" text={`“${owner.quote}”`} />
            <Words className="body" text={LOREM_LONG} />
            <div className="founder__sig" data-fade>
              <strong>{owner.name}</strong>
              <span>{owner.role}</span>
            </div>
            <Btn to="/about" variant="ghost" arrow data-fade>About Toran Foods</Btn>
          </div>
        </div>
      </section>

      {/* ============================ EVENTS ============================ */}
      <section className="sec events-teaser" data-dark>
        <div className="wrap">
          <SecHead
            n="05"
            light
            eyebrow="At Enaraa"
            title={["Nights worth", "~remembering"]}
            text="From coffee raves to chef's tables - catch what is coming up next, or look back at the evenings that came before."
          >
            <Btn to="/restaurants/enaraa#events" variant="light" arrow data-fade>See all events</Btn>
          </SecHead>

          <div className="glimpse-strip" data-stagger>
            {enaraa.glimpses[0].photos.slice(0, 4).map((p, i) => (
              <figure key={i} className={"glimpse-strip__item g" + i}>
                <Img src={p} alt={`${enaraa.glimpses[0].title} - photo ${i + 1}`} w={800} />
              </figure>
            ))}
          </div>
          <div className="glimpse-strip__cap" data-fade>
            <span>Past event</span>
            <strong>{enaraa.glimpses[0].title}</strong>
            <Link to="/restaurants/enaraa#glimpses" className="link-arrow link-arrow--light">
              View glimpses <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <Marquee words={["Reserve online", "Or call us", "Upcoming events", "Leave feedback"]} reverse tone="paper" />

      {/* ============================== CTA ============================== */}
      <CtaPanel
        n="06"
        title={["Your table", "~is waiting."]}
        text="Book online in under a minute, or call the restaurant directly - whichever suits you."
        actions={
          <>
            <Btn to="/reserve" variant="light" arrow>Reserve online</Btn>
            <Btn href={brand.phoneHref} variant="outline">Call {brand.phone}</Btn>
          </>
        }
        fine="No payment needed to reserve · Tell us how it went afterwards"
      />
    </>
  );
}
