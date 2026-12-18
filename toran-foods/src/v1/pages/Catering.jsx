import { PageHero, SecHead, Rows, Words, Img, Marquee } from "../components/ui";
import { Form } from "../components/Form";
import { cateringServices, img, LOREM_LONG } from "../content";

export default function Catering() {
  return (
    <>
      <PageHero
        eyebrow="Catering by Toran Foods · Coming soon"
        title={["Catering"]}
        image={img.catering}
        text="The Toran welcome, brought to your venue. Our catering kitchen is being set up now - send an enquiry and we'll be in touch as bookings open."
      />

      <section className="sec">
        <div className="wrap">
          <SecHead n="01" eyebrow="What we cater" title={["For every", "~occasion"]} text={LOREM_LONG} />
          <Rows items={cateringServices} />
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap duo" data-stagger>
          <Img src={img.catering2} alt="" parallax="8" />
          <Img src={img.spread} alt="" parallax="8" />
        </div>
      </section>

      <Marquee words={["Weddings", "Corporate", "House parties", "Festive menus"]} />

      <section className="sec" id="enquire">
        <div className="wrap contact-grid">
          <div>
            <SecHead n="02" split={false} eyebrow="Enquire" title={["Plan your", "~event"]} />
            <Words className="body" text="Share a few details and we'll come back with menus and availability." />
          </div>
          <div data-fade>
            <Form
              className="form--card"
              submit="Send enquiry"
              success={{ title: "Enquiry received", text: "Thank you - our catering team will reach out with next steps." }}
              fields={[
                { name: "name", label: "Name", required: true, half: true, autoComplete: "name" },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true, autoComplete: "tel" },
                { name: "email", label: "Email", type: "email", autoComplete: "email" },
                { name: "type", label: "Event type", type: "select", required: true, half: true, options: cateringServices.map((s) => s.title) },
                { name: "date", label: "Event date", type: "date", half: true },
                { name: "guests", label: "Approx. guests", type: "number", min: 1, half: true },
                { name: "venue", label: "Venue / city", half: true },
                { name: "notes", label: "Tell us more", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
