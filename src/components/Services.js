import { services } from "../data";
import { Link } from "../router";

// The three service names on the home page; the full text is on the Studio page.
export default function Services() {
  return (
    <section className="split" aria-label="Services">
      <ul className="services">
        {services.map((s) => (
          <li key={s.name} className="service">
            <h2 className="service-name display">{s.name}</h2>
          </li>
        ))}
      </ul>
      <div className="aside">
        <span className="label">Services</span>
        <Link className="text-link aside-end" href="/studio">
          About the studio →
        </Link>
      </div>
    </section>
  );
}
