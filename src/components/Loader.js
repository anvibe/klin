import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import Logo from "./Logo";
import { projects, STUDIO } from "../data";

const MAX_WAIT = 4000;

// Never hold the site back for long: a slow or broken picture still counts as done.
function assetsReady() {
  const picture = new Image();
  picture.src = projects[0].src;
  const loaded = Promise.all([picture.decode(), document.fonts.ready]).catch(() => {});
  return Promise.race([loaded, new Promise((done) => setTimeout(done, MAX_WAIT))]);
}

// First-visit curtain: counts up while the first picture and fonts arrive, then lifts.
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useLayoutEffect(() => {
    let cancelled = false;
    const progress = { value: 0 };
    const paint = () => (count.current.textContent = String(Math.round(progress.value)).padStart(3, "0"));

    const ctx = gsap.context(() => {
      gsap.to(".loader-mark", { scale: 1.12, duration: 0.7, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to(progress, { value: 90, duration: 1.2, ease: "power2.out", onUpdate: paint });
      gsap.to(".loader-bar", { scaleX: 0.9, duration: 1.2, ease: "power2.out" });
    }, root);

    const minimum = new Promise((done) => setTimeout(done, 1200));
    Promise.all([assetsReady(), minimum]).then(() => {
      if (cancelled) return;
      ctx.add(() => {
        gsap
          .timeline({ onComplete: onDone })
          .to(progress, { value: 100, duration: 0.3, onUpdate: paint, overwrite: true })
          .to(".loader-bar", { scaleX: 1, duration: 0.3, overwrite: true }, "<")
          .add(onReveal, "+=0.15")
          .to(root.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" });
      });
    });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="loader" role="status" aria-label={`Loading ${STUDIO}`}>
      <span className="loader-mark" aria-hidden="true">
        <Logo size={96} />
      </span>
      <div className="loader-foot" aria-hidden="true">
        <span>
          {STUDIO.split(" ").map((word) => (
            <span key={word} className="loader-line">
              {word}
            </span>
          ))}
        </span>
        <span ref={count}>000</span>
      </div>
      <span className="loader-bar" aria-hidden="true" />
    </div>
  );
}
