import { useState } from "react";
import { categories, onSet, STUDIO } from "../data";

const KINDS = [...categories, "Post only"];
const STEPS = [
  "Tell us what you are making and when it needs to be finished.",
  "A producer will reply within two working days.",
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="split screen">
      <div className="contact-main">
        <h1 className="display split-pad contact-title">Start a project</h1>

        {sent ? (
          <div className="contact-done split-pad" role="status">
            <h2 className="display">Message received</h2>
            <p>Thank you. Someone from {STUDIO} will write back shortly.</p>
            <button type="button" className="view-project" onClick={() => setSent(false)}>
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="cell">
              <span className="label">Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label className="cell">
              <span className="label">Email address</span>
              <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <fieldset className="kinds">
              <legend className="label">Type of project</legend>
              <div className="kind-list">
                {KINDS.map((k) => (
                  <label key={k} className="check">
                    <input type="checkbox" name="kind" value={k} />
                    <span>{k}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="cell cell-wide cell-message">
              <span className="label">Your message</span>
              <span id="message-hint" className="hint">
                What are you making, how long is it, and when does it need to be finished?
              </span>
              <textarea
                name="message"
                aria-label="Your message"
                aria-describedby="message-hint"
                placeholder="Start typing your message…"
              />
            </label>
            <div className="contact-send">
              <label className="check consent">
                <input type="checkbox" required />
                <span>I agree to be contacted about my enquiry to {STUDIO}.</span>
              </label>
              <button type="submit" className="view-project">
                Submit
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="aside aside-flush">
        <div className="media contact-photo">
          <img src={onSet[1].src} alt={onSet[1].alt} />
        </div>
        <ol>
          {STEPS.map((text, i) => (
            <li key={text} className="tile service-tile">
              <span className="aside-num">{String(i + 1).padStart(3, "0")}</span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
