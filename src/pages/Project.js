import CtaBand from "../components/CtaBand";
import ProjectRow from "../components/ProjectRow";
import { projects } from "../data";

export default function Project({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Category", project.kind],
    ["Client", project.client || "[CLIENT]"],
    ["Year", project.year || "[YEAR]"],
    ["Credits", project.credits || "[CREDITS]"],
  ];
  const stills = project.stills.length ? project.stills : [null, null, null];

  return (
    <div className="page-top">
      <div className="split project-hero">
        <div className="media">
          <img src={project.src} alt={project.alt} />
          <h1 className="display media-title">{project.title}</h1>
        </div>
        <dl className="aside aside-flush facts">
          {facts.map(([term, value]) => (
            <div key={term} className="tile">
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="split">
        <p className="lead split-pad">{project.description || "[PROJECT DESCRIPTION]"}</p>
        <div className="aside">
          <h2 className="label">About the project</h2>
        </div>
      </section>

      <section className="split" aria-label="Stills">
        <div className="thirds">
          {stills.map((s, i) =>
            s ? (
              <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
            ) : (
              <div key={i} className="still-empty">
                [STILL {i + 1}]
              </div>
            )
          )}
        </div>
        <div className="aside">
          <h2 className="label">Stills</h2>
        </div>
      </section>

      <ProjectRow project={next} label="Next project" action="Next project" />
      <CtaBand />
    </div>
  );
}
