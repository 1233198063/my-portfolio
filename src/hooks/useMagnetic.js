import { useEffect } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const SELECTOR = ".button, .link-arrow";
const PULL = 0.22; // share of the pointer's distance from the centre that the element follows
const MAX = 6; // px

const limit = (value) => Math.max(-MAX, Math.min(MAX, value));

// Buttons and arrow links lean toward the pointer while it is over them and spring back when
// it leaves. The offset goes to --mag-x / --mag-y, which base.css feeds to the `translate`
// property, so the elements' own transforms are untouched. Mouse/trackpad only, never under
// reduced motion.
export default function useMagnetic() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !canHover) return undefined;

    let active = null;
    let offset = { x: 0, y: 0 };

    const release = () => {
      if (!active) return;
      active.classList.remove("is-magnetic");
      active.style.removeProperty("--mag-x");
      active.style.removeProperty("--mag-y");
      active = null;
      offset = { x: 0, y: 0 };
    };

    const onMove = (event) => {
      const el = event.target instanceof Element ? event.target.closest(SELECTOR) : null;
      if (el !== active) release();
      if (!el) return;
      active = el;
      // Measure from where the element rests, not where the pull has already moved it.
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - offset.x;
      const cy = rect.top + rect.height / 2 - offset.y;
      offset = { x: limit((event.clientX - cx) * PULL), y: limit((event.clientY - cy) * PULL) };
      el.classList.add("is-magnetic");
      el.style.setProperty("--mag-x", `${offset.x.toFixed(1)}px`);
      el.style.setProperty("--mag-y", `${offset.y.toFixed(1)}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      release();
    };
  }, [reduced]);
}
