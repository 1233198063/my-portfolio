import { useEffect } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const RADIUS = 130; // px around the pointer that its light reaches

// Letters near the pointer catch its light: each `.hero__letter` inside `ref` gets --k from
// 0 (out of reach) to 1 (under the pointer), which Hero.css turns into a warmer color and a
// slight lift. Mouse/trackpad only, never under reduced motion. One rAF per frame at most,
// with all measuring done before any writing.
export default function useLetterLight(ref) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = ref.current;
    const canHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!root || reduced || !canHover) return undefined;

    const letters = Array.from(root.querySelectorAll(".hero__letter"));
    const lit = letters.map(() => 0);
    let point = null;
    let frame = 0;

    const flush = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      const near =
        point &&
        point.x > box.left - RADIUS && point.x < box.right + RADIUS &&
        point.y > box.top - RADIUS && point.y < box.bottom + RADIUS;
      const next = letters.map((letter) => {
        if (!near) return 0;
        const r = letter.getBoundingClientRect();
        const d = Math.hypot(point.x - (r.left + r.width / 2), point.y - (r.top + r.height / 2));
        return Math.max(0, 1 - d / RADIUS) ** 2;
      });
      next.forEach((k, i) => {
        if (Math.abs(k - lit[i]) < 0.01 && !(k === 0 && lit[i] !== 0)) return;
        lit[i] = k;
        letters[i].style.setProperty("--k", k.toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      point = { x: event.clientX, y: event.clientY };
      schedule();
    };

    const onLeave = () => {
      point = null;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      letters.forEach((letter) => letter.style.removeProperty("--k"));
    };
  }, [ref, reduced]);
}
