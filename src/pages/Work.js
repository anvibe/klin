import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import WorkGrid from "../components/WorkGrid";
import CtaBand from "../components/CtaBand";
import { accents, categories, projects } from "../data";
import { useReveal } from "../motion";

const SLIDE_SECONDS = 5;
const filters = ["All", ...categories];
// The filters take turns through the three accents, like the project cards.
const turns = Object.values(accents);
const SUBTITLES = {
  All: "Every project",
  Film: "Music, brand and short",
  Campaign: "Commercials and launches",
  Titles: "Title sequences",
  Live: "Events and installations",
};
const inCategory = (c) => (c === "All" ? projects : projects.filter((p) => p.category === c));

export default function Work() {
  const [filter, setFilter] = useState("All");
  const shown = inCategory(filter);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  // Don't swap the projects while someone is looking through them.
  const [overGrid, setOverGrid] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const playing = !paused && !overGrid && !scrolled;

  const grid = useReveal(filter, {
    words: ".work-card .display",
    rise: ".work-card .label",
    fade: ".work-card img",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const next = setTimeout(
      () => setFilter((f) => filters[(filters.indexOf(f) + 1) % filters.length]),
      SLIDE_SECONDS * 1000
    );
    return () => clearTimeout(next);
  }, [filter, playing]);

  return (
    <div className="page-top">
      <h1 className="sr-only">Work</h1>
      <div className="split work-layout">
        <div
          ref={grid}
          onPointerEnter={() => setOverGrid(true)}
          onPointerLeave={() => setOverGrid(false)}
          onFocus={() => setOverGrid(true)}
          onBlur={() => setOverGrid(false)}
        >
          <WorkGrid key={filter} projects={shown} />
        </div>
        <div className="aside aside-flush">
          <div className="filters" role="group" aria-label="Filter by category">
            {filters.map((c, i) => {
              const active = filter === c;
              const Icon = paused ? Play : Pause;
              return (
                // Choosing another filter shows it; pressing the current one pauses or resumes.
                <button
                  key={c}
                  type="button"
                  className="tile"
                  style={{ "--accent": turns[i % turns.length] }}
                  aria-pressed={active}
                  aria-label={`${c}, ${SUBTITLES[c]}, ${inCategory(c).length} projects${active ? `. ${paused ? "Play" : "Pause"} rotation` : ""}`}
                  onClick={() => (active ? setPaused((v) => !v) : setFilter(c))}
                >
                  {active && (
                    <span
                      className={`tile-fill${playing ? "" : " is-held"}`}
                      style={{ animationDuration: `${SLIDE_SECONDS}s` }}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {c}
                    <span className="filter-sub">{SUBTITLES[c]}</span>
                  </span>
                  <span className="aside-num">
                    {String(inCategory(c).length).padStart(3, "0")}
                    {active && <Icon size={12} aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p className="sr-only" role={playing ? undefined : "status"}>
        {shown.length} projects shown
      </p>
      <CtaBand />
    </div>
  );
}
