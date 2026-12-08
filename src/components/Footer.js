import Logo from "./Logo";
import { STUDIO } from "../data";
import { Link } from "../router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="brand" href="/" aria-label={`${STUDIO}, home`}>
        <Logo size={24} />
      </Link>
      <span>{STUDIO}. Creative, production and post.</span>
      <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0 })}>
        Back to top
      </button>
    </footer>
  );
}
