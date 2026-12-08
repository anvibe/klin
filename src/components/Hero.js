import { useEffect, useState } from "react";
import { Pause, Play, Plus } from "lucide-react";
import { projects, STUDIO } from "../data";
import { Link } from "../router";
import { useReveal } from "../motion";

const SLIDE_SECONDS = 5;
const featured = projects.filter((p) => p.featured);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const current = featured[index];
  const copy = useReveal(current.slug, { words: ".hero-title > span" });

  useEffect(() => {
    if (paused) return;
    const next = setTimeout(() => setIndex((i) => (i + 1) % featured.length), SLIDE_SECONDS * 1000);
    return () => clearTimeout(next);
  }, [index, paused]);

  return (
    <section className="hero" style={{ "--accent": current.accent }} aria-roledescription="carousel" aria-label="Featured projects">
      <div className="hero-stage">
        {featured.map((p, i) => (
          <img
            key={p.slug}
            className={`hero-img${i === index ? " is-active" : ""}`}
            src={p.src}
            alt={i === index ? p.alt : ""}
            aria-hidden={i !== index}
          />
        ))}
        <div className="hero-shade" />
      </div>

      <div ref={copy} className="hero-copy">
        <p className="hero-meta">
          <span>{STUDIO}</span>
          <span>Creative | Production | Post</span>
        </p>
        <div className="hero-row">
          <h1 key={current.slug} className="hero-title" aria-live={paused ? "polite" : "off"}>
            {current.headline.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h1>
          <Link className="view-project" href={`/work/${current.slug}`}>
            <Plus size={18} aria-hidden="true" />
            View project
          </Link>
        </div>
      </div>

      <div className="hero-tabs" role="group" aria-label="Choose a featured project">
        {featured.map((p, i) => {
          const active = i === index;
          const Icon = paused ? Play : Pause;
          return (
            // Choosing another tile shows it; pressing the current one pauses or resumes.
            <button
              key={p.slug}
              type="button"
              aria-current={active}
              aria-label={`${p.title}, ${p.kind}${active ? `. ${paused ? "Play" : "Pause"} slideshow` : ""}`}
              className={`hero-tab${active ? " is-active" : ""}`}
              onClick={() => (active ? setPaused((v) => !v) : setIndex(i))}
            >
              {active && !paused && (
                <span className="tile-fill" style={{ animationDuration: `${SLIDE_SECONDS}s` }} aria-hidden="true" />
              )}
              <span className="tab-label">
                <span className="tab-title">{p.title}</span>
                {p.kind}
              </span>
              <span className="tab-num">
                {active && <Icon size={14} aria-hidden="true" />}
                {String(i + 1).padStart(3, "0")}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
