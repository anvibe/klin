import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

/*
 * Animates text inside the returned ref whenever `key` changes (and on first load).
 * `words` selectors rise word by word from behind a mask; `rise` selectors fade up in turn.
 * Anything below the screen waits and plays once when it is scrolled into view.
 * Split elements must remount when their text changes, so give their parent a React key.
 */
export function useReveal(key, { words, rise, fade, delay = 0 }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const find = (selector) => (selector ? [...ref.current.querySelectorAll(selector)] : []);

    // Splits what is on screen now from what has to be scrolled to.
    const byPosition = (elements) => {
      const now = [];
      const later = [];
      elements.forEach((el) => (el.getBoundingClientRect().top < window.innerHeight ? now : later).push(el));
      return [now, later];
    };
    const onScroll = (trigger) => ({ trigger, start: "top 92%", once: true });
    // Neighbours that arrive together still take turns.
    const turn = (el) => ([...el.parentElement.children].indexOf(el) % 4) * 0.08;

    const ctx = gsap.context(() => {
      const wordsFrom = { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: { amount: 0.5 } };
      const split = (el) => new SplitText(el, { type: "words", mask: "words", aria: "none" }).words;
      const [headings, laterHeadings] = byPosition(find(words));
      if (headings.length) gsap.from(headings.flatMap(split), { ...wordsFrom, delay });
      laterHeadings.forEach((el) => gsap.from(split(el), { ...wordsFrom, scrollTrigger: onScroll(el) }));

      // Opacity only (not visibility), so links further down can still be reached with Tab.
      const riseFrom = { y: 24, opacity: 0, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" };
      const [items, laterItems] = byPosition(find(rise));
      if (items.length) gsap.from(items, { ...riseFrom, stagger: 0.06, delay: delay + 0.15 });
      laterItems.forEach((el) => gsap.from(el, { ...riseFrom, delay: turn(el), scrollTrigger: onScroll(el) }));

      const fadeFrom = { opacity: 0, duration: 0.7, ease: "power2.out", clearProps: "opacity" };
      const [pictures, laterPictures] = byPosition(find(fade));
      if (pictures.length) gsap.from(pictures, { ...fadeFrom, stagger: 0.08 });
      laterPictures.forEach((el) => gsap.from(el, { ...fadeFrom, scrollTrigger: onScroll(el.parentElement) }));
    }, ref);

    return () => ctx.revert();
  }, [key]);

  return ref;
}
