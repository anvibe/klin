import { Plus } from "lucide-react";
import { Link } from "../router";

export default function CtaBand() {
  return (
    <section className="split cta-band">
      <h2 className="display split-pad">Have something to make?</h2>
      <div className="aside">
        <Link className="view-project aside-end" href="/contact">
          <Plus size={18} aria-hidden="true" />
          Start a project
        </Link>
      </div>
    </section>
  );
}
