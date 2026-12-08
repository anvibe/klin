import { onSet } from "../data";

export default function OnSet() {
  return (
    <section className="split screen" aria-labelledby="onset-title">
      <div className="onset-frames">
        {onSet.map((o) => (
          <figure key={o.cap} className="media">
            <img src={o.src} alt={o.alt} loading="lazy" />
            <figcaption className="label">{o.cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="aside">
        <h2 id="onset-title" className="display onset-title">On set</h2>
        <p className="aside-end">Most of the job happens in the dark, in the gaps between takes. A few frames from those hours.</p>
      </div>
    </section>
  );
}
