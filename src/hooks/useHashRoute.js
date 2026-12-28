import { useEffect, useState } from "react";

// "#/work/<id>" opens a case study; any other hash ("#work", "#about", "") is a place on the
// home page. Hash routes need no server rewrites, so they work as-is on GitHub Pages.
const CASE = /^#\/work\/([\w-]+)/;

export const caseHref = (id) => `#/work/${id}`;

const parse = () => {
  const match = window.location.hash.match(CASE);
  return match ? { page: "case", id: match[1] } : { page: "home", id: null };
};

export default function useHashRoute() {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
