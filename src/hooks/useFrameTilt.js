import { useEffect } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const MAX_TILT = 3; // degrees at the frame's edge

// The project frame leans toward the pointer like a picture caught in the hand, and a glare
// follows the pointer across the glass. Writes --rx / --ry (tilt) and --gx / --gy (glare
// position) for Work.css. While a button is held the frame lies flat, so dragging inside a
// demo lands where the pointer is. Mouse/trackpad only, never under reduced motion.
export default function useFrameTilt(ref) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const canHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!el || reduced || !canHover) return undefined;

    let frame = 0;
    let pressed = false;
    let point = null;

    const flush = () => {
      frame = 0;
      if (!point) return;
      // Measure the untransformed box so the tilt does not feed back into itself.
      const { offsetWidth: w, offsetHeight: h } = el;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(-0.5, Math.min(0.5, (point.x - (rect.left + rect.width / 2)) / w));
      const ny = Math.max(-0.5, Math.min(0.5, (point.y - (rect.top + rect.height / 2)) / h));
      const k = pressed ? 0 : 2 * MAX_TILT;
      el.style.setProperty("--ry", `${(nx * k).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-ny * k).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      point = { x: event.clientX, y: event.clientY };
      el.classList.add("is-tilting");
      schedule();
    };

    const onLeave = () => {
      point = null;
      el.classList.remove("is-tilting");
      ["--rx", "--ry", "--gx", "--gy"].forEach((name) => el.style.removeProperty(name));
    };

    const onDown = () => {
      pressed = true;
      el.classList.add("is-pressed");
      schedule();
    };

    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      el.classList.remove("is-pressed");
      schedule();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (frame) cancelAnimationFrame(frame);
      onLeave();
    };
  }, [ref, reduced]);
}
