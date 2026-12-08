import { Link } from "../router";

export default function WorkCard({ project }) {
  return (
    <Link className="work-card media" style={{ "--accent": project.accent }} href={`/work/${project.slug}`}>
      <img src={project.src} alt={project.alt} loading="lazy" />
      <div className="media-title">
        <h2 className="display">{project.title}</h2>
        <span className="label">{project.kind}</span>
      </div>
    </Link>
  );
}
