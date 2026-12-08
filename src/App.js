import { useCallback, useEffect, useState } from "react";
import "./styles.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Project from "./pages/Project";
import Studio from "./pages/Studio";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { accents, projects, STUDIO } from "./data";
import { usePath } from "./router";
import { useReveal } from "./motion";

function resolve(path) {
  if (path === "/") return { title: STUDIO, page: <Home /> };
  if (path === "/work") return { title: "Work", page: <Work /> };
  if (path === "/studio") return { title: "Studio", accent: accents.amber, page: <Studio /> };
  if (path === "/contact") return { title: "Start a project", accent: accents.cobalt, page: <Contact /> };
  const slug = path.match(/^\/work\/([^/]+)$/)?.[1];
  const project = projects.find((p) => p.slug === slug);
  if (project) return { title: project.title, accent: project.accent, page: <Project key={slug} project={project} /> };
  return { title: "Page not found", page: <NotFound /> };
}

export default function App() {
  // The site mounts as the loader lifts, so its entrance animations are seen.
  const [stage, setStage] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "loading"
  );
  const reveal = useCallback(() => setStage("revealing"), []);
  const done = useCallback(() => setStage("done"), []);

  return (
    <>
      {stage !== "done" && <Loader onReveal={reveal} onDone={done} />}
      {stage !== "loading" && <Site />}
    </>
  );
}

function Site() {
  const path = usePath();
  const { title, page, accent = accents.lime } = resolve(path);

  // The work grid and the home and studio headlines change without a page change, so they animate themselves.
  const main = useReveal(path, {
    words: "h1.display:not(.hero-title, .studio-title), .split .display:not(.studio-title), .project-row .display",
    rise: ".hero-meta > span, .view-project, .tab-label, .tab-num, .filters .tile > span:not(.tile-fill), .label:not(.work-card .label), .tile:not(button), .rotor > span:not(.tile-fill), .lead, .aside > p, .text-link, .contact-done p",
    fade: ".project-hero img, .onset-frames img, .project-row img, .thirds > *",
    delay: 0.1,
  });

  useEffect(() => {
    document.title = title === STUDIO ? STUDIO : `${title} | ${STUDIO}`;
  }, [title]);

  return (
    <div className="app" style={{ "--accent": accent }}>
      <Header path={path} />
      <main ref={main}>
        <div key={path}>{page}</div>
      </main>
      <Footer />
    </div>
  );
}
