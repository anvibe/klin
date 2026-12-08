import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { aboutImage, accents, onSet, services, STUDIO } from "../data";
import { useReveal } from "../motion";

const SLIDE_SECONDS = 5;
const turns = Object.values(accents);
// One picture for each service, in the same order.
const pictures = [aboutImage, onSet[0], onSet[2]];

// Full screen like the home hero: picture and headline, with the services stacked in the column.
export default function Statement() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // The headline replays with each picture, like the home hero.
  const copy = useReveal(index, { words: ".studio-title" });

  useEffect(() => {
    if (paused) return;
    const next = setTimeout(() => setIndex((i) => (i + 1) % services.length), SLIDE_SECONDS * 1000);
    return () => clearTimeout(next);
  }, [index, paused]);

  return (
    <section className="split screen">
      <div className="media studio-hero">
        {pictures.map((p, i) => (
          <img
            key={p.src}
            className={i === index ? "is-active" : undefined}
            src={p.src}
            alt={i === index ? p.alt : ""}
            aria-hidden={i !== index}
          />
        ))}
        <div ref={copy} className="studio-copy">
          <p className="label">Studio</p>
          <h1 key={index} className="display studio-title">
            {STUDIO} is a small film studio that makes big, odd, carefully lit things for people who want to be remembered.
          </h1>
        </div>
      </div>
      <ul className="aside aside-flush" aria-label="Services">
        {services.map((s, i) => {
          const active = i === index;
          const Icon = paused ? Play : Pause;
          return (
            <li key={s.name}>
              {/* Choosing another service shows it; pressing the current one pauses or resumes. */}
              <button
                type="button"
                className="tile service-tile rotor"
                style={{ "--accent": turns[i % turns.length] }}
                aria-pressed={active}
                onClick={() => (active ? setPaused((v) => !v) : setIndex(i))}
              >
                {active && (
                  <span
                    className={`tile-fill${paused ? " is-held" : ""}`}
                    style={{ animationDuration: `${SLIDE_SECONDS}s` }}
                    aria-hidden="true"
                  />
                )}
                <span className="aside-num">
                  {String(i + 1).padStart(3, "0")}
                  {active && <Icon size={14} aria-hidden="true" />}
                </span>
                <span className="service-label">{s.name}</span>
                <span className="service-text">{s.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
