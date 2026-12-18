import { Link } from "react-router-dom";
import { PageHero, Arrow, SecHead } from "../components/ui";
import { Form } from "../components/Form";
import { brand, enaraa } from "../content";

export default function Contact() {
  const cards = [
    { k: "Call", v: brand.phone, href: brand.phoneHref },
    { k: "Email", v: brand.email, href: `mailto:${brand.email}` },
    { k: "Visit Enaraa", v: "Get directions", href: enaraa.mapHref, ext: true },
    { k: "Office", v: brand.address },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={["Say", "~hello"]}
        text="Questions, partnerships, private events or press - reach the Toran Foods team here."
      />
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="contact-cards" data-stagger>
            {cards.map((c) =>
              c.href ? (
                <a key={c.k} className="ccard" href={c.href} {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <em>{c.k}</em><strong>{c.v}</strong><Arrow up={c.ext} />
                </a>
              ) : (
                <div key={c.k} className="ccard"><em>{c.k}</em><strong>{c.v}</strong></div>
              )
            )}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap contact-grid">
          <div>
            <SecHead n="01" split={false} eyebrow="Write to us" title={["Drop us", "~a line"]} />
            <ul className="quicklinks" data-stagger>
              <li><Link to="/reserve">Reserve a table <Arrow /></Link></li>
              <li><Link to="/catering">Catering enquiry <Arrow /></Link></li>
              <li><Link to="/careers">Work with us <Arrow /></Link></li>
              <li><Link to="/feedback">Leave feedback <Arrow /></Link></li>
            </ul>
          </div>
          <div data-fade>
            <Form
              className="form--card"
              submit="Send message"
              fields={[
                { name: "name", label: "Name", required: true, half: true, autoComplete: "name" },
                { name: "phone", label: "Phone", type: "tel", half: true, autoComplete: "tel" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "subject", label: "Subject", type: "select", required: true, options: ["General enquiry", "Enaraa Restaurant", "Catering", "Events", "Partnerships", "Press"] },
                { name: "message", label: "Message", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
