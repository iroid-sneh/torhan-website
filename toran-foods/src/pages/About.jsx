import { PageHero, SecHead, Rows, Words, Img, Lines, Eyebrow, CtaPanel, Btn } from "../components/ui";
import { owner, values, img, LOREM_LONG } from "../content";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Toran Foods LLP"
        title={["About", "~Toran Foods"]}
        text="Toran Foods LLP is a hospitality group: a parent house for restaurant chains, a catering kitchen and the ventures still to come."
      />

      <section className="sec sec--tight">
        <div className="wrap story">
          <Img src={img.guests} alt="" parallax="8" className="story__img" />
          <div className="story__copy">
            <Eyebrow n="01">Our story</Eyebrow>
            <Lines as="h2" className="h2" lines={["Why", "~a toran?"]} />
            <Words className="body" text="A toran is the garland hung over an Indian doorway — marigolds and mango leaves strung to welcome guests in. We chose the name because that welcome is the whole idea." />
            <Words className="body" text={LOREM_LONG} />
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="wrap">
          <Eyebrow n="02">What we believe</Eyebrow>
          <Words as="p" mode="scrub" className="manifesto__text" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." />
        </div>
      </section>

      {/* ============================ OWNER ============================ */}
      <section className="sec founder" id="founder" data-dark>
        <div className="wrap founder__grid">
          <div className="founder__media">
            <Img src={owner.photo} alt={owner.name} parallax="8" className="founder__img" />
          </div>
          <div className="founder__copy">
            <Eyebrow n="03" light>Owner background</Eyebrow>
            <Lines as="h2" className="h2" lines={[owner.name.split(" ")[0], "~" + owner.name.split(" ").slice(1).join(" ")]} />
            <p className="founder__role" data-fade>{owner.role}</p>
            <Words as="blockquote" className="founder__quote" text={`“${owner.quote}”`} />
            {owner.bio.map((b, i) => <Words key={i} className="body" text={b} />)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead n="04" eyebrow="Our values" title={["What we", "~stand for"]} text="Four ideas guide every outlet, menu and hire." />
          <Rows items={values} />
        </div>
      </section>

      <CtaPanel
        n="05"
        eyebrow="Our restaurants"
        title={["Come", "~say hello."]}
        text="Meet the family — start with Enaraa, open now."
        actions={
          <>
            <Btn to="/restaurants" variant="light" arrow>Restaurant chains</Btn>
            <Btn to="/contact" variant="outline">Contact us</Btn>
          </>
        }
      />
    </>
  );
}
