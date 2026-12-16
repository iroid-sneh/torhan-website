import { PageHero, Arrow, Img } from "../components/ui";
import { Form } from "../components/Form";
import { brand, enaraa, img, verticals } from "../content";

const today = () => new Date().toISOString().slice(0, 10);

export const reserveFields = (enaraaOnly = false) => [
  { name: "name", label: "Full name", required: true, half: true, autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", required: true, half: true, autoComplete: "tel" },
  ...(enaraaOnly
    ? []
    : [{ name: "outlet", label: "Restaurant", type: "select", required: true, options: verticals.filter((v) => v.live).map((v) => v.name) }]),
  { name: "date", label: "Date", type: "date", required: true, half: true, min: today() },
  { name: "time", label: "Time", type: "time", required: true, half: true },
  { name: "guests", label: "Guests", type: "select", required: true, half: true, options: ["1", "2", "3", "4", "5", "6", "7", "8", "9+"] },
  { name: "occasion", label: "Occasion", type: "select", half: true, placeholder: "Optional", options: ["Birthday", "Anniversary", "Business", "Date night", "Other"] },
  { name: "notes", label: "Special requests", type: "textarea", placeholder: "Allergies, seating preferences…" },
];

export default function Reserve() {
  return (
    <>
      <PageHero
        eyebrow="Reserve a table"
        title={["Reserve", "~a table"]}
        text="Send a request below and we'll call to confirm — or skip the form and ring the restaurant directly."
      />
      <section className="sec sec--tight">
        <div className="wrap reserve-block__grid reserve-page">
          <div className="reserve-block__side">
            <Img src={img.table} alt="" className="reserve-img" parallax="6" />
            <a href={enaraa.phoneHref} className="callcard" data-fade>
              <em>Call to reserve</em>
              <strong>{brand.phone}</strong>
              <span className="link-arrow">Tap to call <Arrow /></span>
            </a>
          </div>
          <div data-fade>
            <Form
              className="form--card"
              fields={reserveFields()}
              submit="Request reservation"
              success={{ title: "Request received", text: "We'll call you shortly to confirm your table." }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
