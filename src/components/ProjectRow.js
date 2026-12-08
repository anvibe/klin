import { Plus } from "lucide-react";
import { Link } from "../router";

// Large picture with the title on the left, details and button in the column.
export default function ProjectRow({ project, label, action = "View project" }) {
  return (
    <Link className="split project-row" style={{ "--accent": project.accent }} href={`/work/${project.slug}`}>
      <div className="media">
        <img src={project.src} alt={project.alt} loading="lazy" />
        <h3 className="display media-title">{project.title}</h3>
      </div>
      <div className="aside">
        <span className="aside-num">{label}</span>
        <span>{project.kind}</span>
        <span className="view-project">
          <Plus size={18} aria-hidden="true" />
          {action}
        </span>
      </div>
    </Link>
  );
}
