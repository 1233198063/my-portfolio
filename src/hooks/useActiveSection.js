import { useEffect, useState } from "react";

// Tracks which section crosses a thin band at the middle of the viewport.
// IntersectionObserver replaces the old scroll listener (no per-scroll layout reads).
// Pass a changing `key` (e.g. the route) to observe again once a different page has rendered.
export default function useActiveSection(ids, key) {
  const [active, setActive] = useState("");

  useEffect(() => {
    setActive("");
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids, key]);

  return active;
}
