import { useState } from "react";
import { PageHero, SecHead, Arrow, Img, Words } from "../components/ui";
import { Form } from "../components/Form";
import { openings, img, LOREM_SHORT } from "../content";
import { scrollToEl } from "../lib/motion";

export default function Careers() {
  const [role, setRole] = useState("");
  const pick = (title) => {
    setRole(title);
    scrollToEl("#apply");
  };
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={["Join the", "~family"]}
        text="We're growing - new outlets, a catering kitchen and more. If you love hospitality, there's a place at our table."
      />

      <section className="sec sec--tight">
        <div className="wrap careers-band">
          <Img src={img.chef} alt="" parallax="8" className="careers-band__a" />
          <Img src={img.kitchen} alt="" parallax="8" className="careers-band__b" />
          <div className="careers-band__copy">
            <Words className="statement" text="Good food is made by people who are looked after. Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead n="01" eyebrow="Open roles" title={["Current", "~openings"]} text={LOREM_SHORT} />
          <ul className="rows" data-stagger>
            {openings.map((o, i) => (
              <li key={o.title} className="row" onClick={() => pick(o.title)} tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick(o.title))}>
                <span className="row__num">{String(i + 1).padStart(2, "0")}</span>
                <div className="row__body"><h3 className="row__title">{o.title}</h3></div>
                <span className="row__meta">{o.meta} · {o.type}</span>
                <span className="row__arrow"><Arrow /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" id="apply">
        <div className="wrap contact-grid">
          <div>
            <SecHead n="02" split={false} eyebrow="Apply" title={["Send your", "~application"]} />
            <Words className="body" text="Tell us a little about yourself and attach your CV. We'll be in touch if there's a fit." />
          </div>
          <div data-fade>
            <Form
              key={role}
              className="form--card"
              submit="Submit application"
              success={{ title: "Application sent", text: "Thanks for your interest in Toran Foods. We'll review it and reach out." }}
              fields={[
                { name: "name", label: "Full name", required: true, half: true, autoComplete: "name" },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true, autoComplete: "tel" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "role", label: "Role", type: "select", required: true, options: openings.map((o) => o.title), ...(role ? { defaultValue: role } : {}) },
                { name: "cv", label: "CV / Resume", type: "file", accept: ".pdf,.doc,.docx" },
                { name: "message", label: "Why Toran Foods?", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
