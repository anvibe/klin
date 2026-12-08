import SectionHead from "../components/SectionHead";
import { Link } from "../router";

export default function NotFound() {
  return (
    <div className="page-top">
      <SectionHead as="h1" title="Page not found">
        <Link className="text-link aside-end" href="/work">
          See all work →
        </Link>
      </SectionHead>
    </div>
  );
}
