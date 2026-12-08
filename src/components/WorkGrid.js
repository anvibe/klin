import WorkCard from "./WorkCard";

export default function WorkGrid({ projects }) {
  return (
    <div className="work-grid">
      {projects.map((p) => (
        <WorkCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
