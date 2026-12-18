import { Link } from "react-router-dom";
import { Btn, Lines, Words, Chars, Eyebrow, Img, CtaPanel, Arrow, CircleBtn, Garland } from "../components/ui";
import ToranMark from "../ToranMark";
import { brand, img, enaraa, owner, logos, verticals, LOREM_LONG } from "../content";

/* Section order follows ERA-RESIDENCE-MOTION-STUDY.md §7:
   sticky hero → house section rises over it → expanding photo → horizontal
   track → manifesto → pinned zoom room → founder rises → CTA → footer.
   The rising sections have a straight top edge with a toran (garland) hung
   along it, in place of ERA's round arch. */
export default function Home() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      {/* 300vh tall; the inner screen is sticky. Type drifts up faster than
          the photo, then the photo zooms while the arch rises over it. */}
      <section className="hh" data-hero-scroll data-dark data-dark-overlap>
        <div className="hh__sticky">
          <div className="hh__bg" data-hero-bg>
            <div className="hh__intro" data-hero-intro>
              <img src={img.interior} alt="" loading="eager" fetchPriority="high" />
            </div>
            <span className="hh__shade" aria-hidden="true"></span>
          </div>

          <div className="hh__content" data-hero-content>
            <div className="hh__top">
              <h1 className="hh__title" data-lines>
                <span className="sr">A welcome at every door.</span>
                <span className="line"><i><Chars text="A welcome" /></i></span>
                <span className="line"><i><Chars text="at every" /></i></span>
                <span className="line line--alt hh__door"><i><Chars text="door." /></i></span>
              </h1>
              <div className="hh__row" data-stagger>
                <span>{brand.legal}</span>
                <span className="hh__status"><b></b>Enaraa - now open</span>
                <span>{brand.tagline}</span>
              </div>
            </div>

            <div className="hh__bottom" data-late="top -55%">
              <Words
                className="hh__lead"
                text="A toran is the garland hung over an Indian doorway to greet guests. Toran Foods carries that welcome into every restaurant, kitchen and celebration we run."
              />
              <div data-fade>
                <CircleBtn to="/reserve" light>Reserve a table</CircleBtn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ HOUSE ============================ */}
      <section className="arch" data-arch-head>
        <Garland />
        <div className="wrap arch__inner">
          <p className="arch__line" aria-hidden="true"><span data-arch-text>ONE FAMILY · MANY TABLES</span></p>
          <div className="arch__row" data-stagger>
            <span>Restaurants</span>
            <ToranMark className="arch__mark" />
            <span>Catering</span>
          </div>
          <span className="arch__rule" data-line-draw></span>
          <Eyebrow n="01">The house</Eyebrow>
          <Words
            className="arch__statement"
            text="Toran Foods LLP is the parent house for a growing family of restaurants and a catering kitchen. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <Link to="/about" className="link-arrow" data-fade>
            Read our story <Arrow />
          </Link>
        </div>
      </section>

      {/* ======================= EXPANDING IMAGE ======================= */}
      <section className="expand">
        <div className="expand__frame" data-expand>
          <img src={img.interior2.replace(/w=\d+/, "w=2000")} alt="Dining room at Enaraa" loading="lazy" />
          <div className="expand__cap">
            <img className="expand__logo" src={logos.enaraa.goldOlive} alt="Enaraa" width="260" height="122" />
            <span>Restaurant by Toran Foods · Now open</span>
          </div>
        </div>
      </section>

      {/* ====================== HORIZONTAL TRACK ======================= */}
      {/* desktop: vertical scroll drives the track sideways (sticky pin) */}
      <section className="hs" data-hscroll id="restaurants">
        <div className="hs__pin" data-hscroll-pin>
          <div className="hs__track" data-hscroll-track>
            <div className="hs__intro">
              <Eyebrow n="02">Restaurant chains</Eyebrow>
              <Lines as="h2" className="hs__title" data-drift lines={["Where", "you'll", "~find us"]} />
              <Words
                className="hs__p"
                text="One restaurant open, one on the way, and a catering kitchen in the making. Each one shares the same welcome."
              />
            </div>

            {verticals.map((v, i) => (
              <Link key={v.key} to={v.to} className={"hs__card" + (v.live ? " is-live" : " is-soon")}>
                <div className="hs__media" data-hclip>
                  <img src={v.image.replace(/w=\d+/, "w=1200")} alt="" loading="lazy" />
                </div>
                <div className="hs__meta" data-stagger>
                  <span className="hs__idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className={"hs__status" + (v.live ? " is-live" : "")}><b></b>{v.status}</span>
                </div>
                <span className="hs__kind" data-fade>{v.kind}</span>
                {v.logo ? (
                  <h3 className="hs__name" data-fade>
                    <img className="hs__logo" src={logos.enaraa.goldMaroon} alt={v.name} width="300" height="141" />
                  </h3>
                ) : (
                  <Lines as="h3" className="hs__name" lines={[v.name]} />
                )}
                <p className="hs__blurb" data-fade>{v.blurb}</p>
                <span className="hs__cta" data-fade>{v.cta} <Arrow /></span>
              </Link>
            ))}

            <div className="hs__end">
              <CircleBtn to="/restaurants">All restaurants</CircleBtn>
            </div>
          </div>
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

      {/* ========================= ZOOM ROOM =========================== */}
      {/* 200vh, sticky; the photos fly outward and the room fades as the
          founder arch rises over it */}
      <section className="zoom" data-zoom-area data-dark data-dark-overlap>
        <div className="zoom__sticky">
          <div className="zoom__fade" data-zoom-fade>
            <div className="zoom__media" data-zoom-media aria-hidden="true">
              {enaraa.glimpses[0].photos.slice(0, 4).map((p, i) => (
                <Img key={i} src={p} className={"zoom__ph z" + i} w={700} />
              ))}
            </div>
            <div className="zoom__copy">
              <Eyebrow n="04" light>At Enaraa</Eyebrow>
              <Lines as="h2" className="zoom__title" lines={["Nights worth", "~remembering"]} />
              <Words
                className="zoom__p"
                text="From coffee raves to chef's tables - catch what is coming up next, or look back at the evenings that came before."
              />
              <div className="zoom__actions" data-fade>
                <Btn to="/restaurants/enaraa#events" variant="light" arrow>See all events</Btn>
                <Link to="/restaurants/enaraa#glimpses" className="link-arrow link-arrow--light">
                  {enaraa.glimpses[0].title} glimpses <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ OWNER ============================ */}
      <section className="founder founder--arch">
        <Garland />
        <div className="wrap founder__grid">
          <div className="founder__media">
            <div data-slide className="founder__slide">
              <Img src={owner.photo} alt={owner.name} className="founder__img" />
            </div>
            <span className="founder__badge" data-fade>Est. by<br /><b>{owner.name}</b></span>
          </div>
          <div className="founder__copy">
            <Eyebrow n="05">The founder</Eyebrow>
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

      {/* ============================== CTA ============================== */}
      <CtaPanel
        n="06"
        title={["Your table", "~is waiting."]}
        text="Book online in under a minute, or call the restaurant directly - whichever suits you."
        image={img.dining}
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
