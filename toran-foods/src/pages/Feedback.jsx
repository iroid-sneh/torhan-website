import { PageHero, Words } from "../components/ui";
import { Form } from "../components/Form";
import { verticals } from "../content";

export default function Feedback() {
  return (
    <>
      <PageHero
        eyebrow="Leave feedback"
        title={["Tell us", "~how it went"]}
        text="Good, bad or somewhere in between — every note is read by the team and helps us set a better table next time."
      />
      <section className="sec sec--tight">
        <div className="wrap narrow">
          <div data-fade>
            <Form
              className="form--card"
              submit="Send feedback"
              success={{ title: "Thank you", text: "Your feedback has reached the team. We truly appreciate it." }}
              fields={[
                { name: "rating", label: "Your rating", type: "rating" },
                { name: "name", label: "Name", half: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", half: true, autoComplete: "email" },
                { name: "outlet", label: "Where did you visit?", type: "select", required: true, options: [...verticals.filter((v) => v.live).map((v) => v.name), "Catering", "Other"] },
                { name: "visit", label: "Date of visit", type: "date", half: true },
                { name: "topic", label: "About", type: "select", half: true, placeholder: "Optional", options: ["Food", "Service", "Ambience", "Events", "Other"] },
                { name: "message", label: "Your feedback", type: "textarea", required: true },
              ]}
            />
          </div>
          <Words className="fine" text="Feedback is private and goes straight to the Toran Foods team." />
        </div>
      </section>
    </>
  );
}
