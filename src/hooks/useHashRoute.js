import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// "#/work/<id>" opens a case study; any other hash ("#work", "#about", "") is a place on the
// home page. Hash routes need no server rewrites, so they work as-is on GitHub Pages.
const CASE = /^#\/work\/([\w-]+)/;

export const caseHref = (id) => `#/work/${id}`;

// Shared by a card's plate and its case study's cover, so one grows into the other
export const coverTransition = (id) => ({ viewTransitionName: `cover-${id}` });

const parse = () => {
  const match = window.location.hash.match(CASE);
  return match ? { page: "case", id: match[1] } : { page: "home", id: null };
};

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function useHashRoute() {
  const [route, setRoute] = useState(parse);
  const current = useRef(route);

  useEffect(() => {
    const onChange = () => {
      const next = parse();
      const changesPage = next.page !== current.current.page || next.id !== current.current.id;
      current.current = next;
      // A jump within home is a scroll, not a change of place: no transition for that
      if (!changesPage || prefersReducedMotion() || typeof document.startViewTransition !== "function") {
        setRoute(next);
        return;
      }
      // The old page is still on screen here; flushSync renders the new one inside the transition
      document.startViewTransition(() => flushSync(() => setRoute(next)));
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
