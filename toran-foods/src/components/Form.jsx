import { useState } from "react";
import { Arrow } from "./ui";

/**
 * Front-end-only form. No backend was scoped (no payment gateway, no server).
 * `onSubmit` is the single place to wire an email service later
 * (EmailJS / Formspree / a small API) — currently it just resolves.
 */
export function Form({ fields, submit = "Send", success, className = "" }) {
  const [state, setState] = useState("idle"); // idle | sending | done
  const [rating, setRating] = useState(0);

  async function onSubmit(e) {
    e.preventDefault();
    setState("sending");
    // TODO(backend): send Object.fromEntries(new FormData(e.currentTarget))
    await new Promise((r) => setTimeout(r, 700));
    setState("done");
  }

  if (state === "done")
    return (
      <div className={"form form--done " + className} role="status">
        <span className="form__tick" aria-hidden="true">✓</span>
        <h3 className="form__done-title">{success?.title || "Thank you"}</h3>
        <p>{success?.text || "We have received your message and will get back to you shortly."}</p>
        <button className="link-btn" onClick={() => setState("idle")}>Send another</button>
      </div>
    );

  return (
    <form className={"form " + className} onSubmit={onSubmit}>
      <div className="form__grid">
        {fields.map((f) => (
          <Field key={f.name} {...f} rating={rating} setRating={setRating} />
        ))}
      </div>
      <button className="btn btn--solid form__submit" disabled={state === "sending"} data-magnet>
        <span>{state === "sending" ? "Sending…" : submit}</span>
        <Arrow />
      </button>
    </form>
  );
}

function Field({ name, label, type = "text", options, required, half, placeholder, rating, setRating, ...rest }) {
  const id = "f-" + name;
  const cls = "field" + (half ? " field--half" : "");

  if (type === "rating")
    return (
      <fieldset className={cls}>
        <legend className="field__label">{label}</legend>
        <div className="stars" role="radiogroup" aria-label={label}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              className={"star" + (n <= rating ? " is-on" : "")}
              onClick={() => setRating(n)}
            >
              ★
            </button>
          ))}
        </div>
        <input type="hidden" name={name} value={rating} />
      </fieldset>
    );

  return (
    <div className={cls}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required && <em aria-hidden="true"> *</em>}
      </label>
      {type === "textarea" ? (
        <textarea id={id} name={name} rows={4} required={required} placeholder={placeholder} {...rest} />
      ) : type === "select" ? (
        <select id={id} name={name} required={required} defaultValue="" {...rest}>
          <option value="" disabled>
            {placeholder || "Select"}
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input id={id} name={name} type={type} required={required} placeholder={placeholder} {...rest} />
      )}
    </div>
  );
}
