import { Link } from "react-router-dom";
import { PageHero, SecHead, Btn, Arrow, CtaPanel, Words } from "../components/ui";
import { verticals, brand, img } from "../content";

/** The three tiles: Enaraa (live) · Coming soon · Catering. Used on Home too. */
export function VerticalTiles() {
  return (
    <div className="tiles" data-stagger>
      {verticals.map((v, i) => (
        <Link key={v.key} to={v.to} className={"tile" + (v.live ? " tile--live" : " tile--soon")} data-cursor>
          <div className="tile__media">
            <img src={v.image.replace(/w=\d+/, "w=1000")} alt="" loading="lazy" />
          </div>
          <div className="tile__shade" aria-hidden="true"></div>
          <div className="tile__top">
            <span className="tile__idx">{String(i + 1).padStart(2, "0")}</span>
            <span className={"tile__status" + (v.live ? " is-live" : "")}>
              <b></b>
              {v.status}
            </span>
          </div>
          <div className="tile__bottom">
            <span className="tile__kind">{v.kind}</span>
            {v.logo ? (
              <h3 className="tile__name tile__name--logo">
                <img className="tile__logo" src={v.logo} alt={v.name} width="300" height="141" />
              </h3>
            ) : (
              <h3 className="tile__name">{v.name}</h3>
            )}
            <p className="tile__blurb">{v.blurb}</p>
            <span className="tile__cta">
              {v.cta} <Arrow />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Restaurants() {
  return (
    <>
      <PageHero
        eyebrow="Restaurant chains"
        title={["Restaurant", "~chains"]}
        text="Every restaurant under the Toran Foods roof, from the one you can visit tonight to the ones still taking shape."
      />

      <section className="sec sec--tight">
        <div className="wrap">
          <VerticalTiles />
        </div>
      </section>

      <section className="sec">
        <div className="wrap order">
          <div className="order__media">
            <img src={img.spread} alt="" loading="lazy" data-parallax="8" />
          </div>
          <div className="order__copy">
            <SecHead
              n="02"
              split={false}
              eyebrow="Order online"
              title={["Toran at", "~your door"]}
            />
            <Words
              className="body"
              text="Online ordering is on its way. When it launches, this button will take you straight to our ordering app. Until then, reserve a table or call us."
            />
            <div className="order__actions" data-fade>
              <span className="btn btn--soon" aria-disabled="true"><span>Order online · Coming soon</span></span>
              <Btn href={brand.phoneHref} variant="ghost">Call {brand.phone}</Btn>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel
        n="03"
        title={["Start with", "~Enaraa."]}
        text="Our first restaurant is open now. See the room, the plates and what's on this month."
        actions={
          <>
            <Btn to="/restaurants/enaraa" variant="light" arrow>Visit Enaraa</Btn>
            <Btn to="/reserve" variant="outline">Reserve a table</Btn>
          </>
        }
      />
    </>
  );
}
