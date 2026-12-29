import { useCallback, useEffect, useRef, useState } from "react";
import { featuredProjects, stickers } from "../data/content";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import ProjectCover from "./ProjectCover";
import "./StickerBag.css";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Sticker art: flat, soft shapes with no outlines, drawn on a 100×100 box. The white
// die-cut edge is added in CSS so every sticker gets the same border.
const ART = {
  // Room Atelier in miniature: two walls, a floor, a bed, a window and a plant
  room: (
    <>
      <path d="M10 66 50 46 50 10 10 30Z" fill="var(--st-lilac)" />
      <path d="M50 46 90 66 90 30 50 10Z" fill="var(--st-cream)" />
      <path d="M10 66 50 46 90 66 50 86Z" fill="var(--st-butter)" />
      <path d="M60 38 77 46.5 77 32 60 23.5Z" fill="var(--st-mint)" />
      <path d="M20 46 34 39 34 29 20 36Z" fill="var(--st-pink)" />
      <path d="M38 64 56 55 72 63 54 72Z" fill="var(--st-pink)" />
      <path d="M54 72 72 63 72 69 54 78Z" fill="var(--st-rose)" />
      <path d="M38 64 54 72 54 78 38 70Z" fill="var(--st-rose)" />
      <ellipse cx="47" cy="60.5" rx="6" ry="3" fill="var(--st-cream)" />
      <path d="M18 62 24 59 28 61 22 64Z" fill="var(--st-plum)" />
      <circle cx="21" cy="55" r="5" fill="var(--st-sage)" />
      <circle cx="26" cy="52" r="4" fill="var(--st-sage-deep)" />
    </>
  ),
  // A speech bubble that is thinking, with a sparkle
  ai: (
    <>
      <rect x="10" y="24" width="66" height="46" rx="18" fill="var(--st-lilac)" />
      <path d="M24 64 18 84 42 68Z" fill="var(--st-lilac)" />
      <circle cx="30" cy="47" r="5" fill="var(--st-cream)" />
      <circle cx="43" cy="47" r="5" fill="var(--st-cream)" />
      <circle cx="56" cy="47" r="5" fill="var(--st-cream)" />
      <path d="M80 6c2 10 4 12 13 14-9 2-11 4-13 14-2-10-4-12-13-14 9-2 11-4 13-14Z" fill="var(--st-butter)" />
      <path d="M88 42c1 5 2 6 6 7-4 1-5 2-6 7-1-5-2-6-6-7 4-1 5-2 6-7Z" fill="var(--st-pink)" />
    </>
  ),
  // A code card with a pencil resting on it
  code: (
    <>
      <rect x="10" y="16" width="66" height="58" rx="14" fill="var(--st-mint)" />
      <path d="M33 34 22 45 33 56" fill="none" stroke="var(--st-plum)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M55 34 66 45 55 56" fill="none" stroke="var(--st-plum)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 32 40 58" fill="none" stroke="var(--st-rose)" strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(-35 66 74)">
        <rect x="48" y="68" width="38" height="12" rx="3" fill="var(--st-butter)" />
        <rect x="82" y="68" width="9" height="12" rx="3" fill="var(--st-pink)" />
        <path d="M48 68 48 80 37 74Z" fill="var(--st-cream)" />
        <path d="M41 72 41 76 37 74Z" fill="var(--st-ink)" />
      </g>
    </>
  ),
  // A magnifier over a little attention heatmap
  research: (
    <>
      <rect x="56" y="60" width="34" height="13" rx="6.5" transform="rotate(45 62 66)" fill="var(--st-plum)" />
      <circle cx="42" cy="42" r="30" fill="var(--st-plum)" />
      <circle cx="42" cy="42" r="22" fill="var(--st-cream)" />
      <circle cx="37" cy="40" r="11" fill="var(--st-pink)" opacity="0.85" />
      <circle cx="46" cy="47" r="7" fill="var(--st-butter)" />
      <circle cx="33" cy="33" r="4" fill="#fff" opacity="0.9" />
    </>
  ),
  // A dot-grid journal with a bookmark and a heart
  journal: (
    <>
      <rect x="74" y="16" width="8" height="66" rx="3" fill="var(--st-cream)" />
      <rect x="16" y="12" width="62" height="74" rx="8" fill="var(--st-sage)" />
      <rect x="16" y="12" width="11" height="74" rx="5" fill="var(--st-sage-deep)" />
      <rect x="36" y="27" width="32" height="13" rx="4" fill="var(--st-cream)" />
      <path d="M52 70c-8-5-12-9-12-13 0-3 2-5 5-5 3 0 5 2 7 4 2-2 4-4 7-4 3 0 5 2 5 5 0 4-4 8-12 13Z" fill="var(--st-pink)" />
      <path d="M60 84v14l4-4 4 4V84Z" fill="var(--st-rose)" />
    </>
  ),
  // A shield with a tick
  safety: (
    <>
      <path d="M50 8c12 8 24 10 34 10 0 34-12 58-34 74C28 76 16 52 16 18c10 0 22-2 34-10Z" fill="var(--st-sage)" />
      <path d="M50 18c8 5 16 7 24 7-1 24-9 42-24 54Z" fill="var(--st-mint)" opacity="0.7" />
      <path d="M34 48 46 60 68 36" fill="none" stroke="var(--st-cream)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

// Where each sticker sits in the bag: centre (x, y) and size in % of the stage width, a tilt,
// and a layer (z: higher is nearer the front plastic). Packed the way a real bag settles:
// bigger and smaller stickers, overlapping a little, heavier toward the bottom, and the
// room poking out of the opening as an invitation.
const IN_BAG = {
  ai: { x: 63, y: 59, size: 24, tilt: 11, z: 1 },
  safety: { x: 81, y: 66, size: 19, tilt: 14, z: 2 },
  room: { x: 30, y: 39, size: 27, tilt: -9, z: 3 },
  research: { x: 30, y: 71, size: 21, tilt: 13, z: 4 },
  journal: { x: 49, y: 75, size: 23, tilt: -6, z: 5 },
  code: { x: 67, y: 79, size: 20, tilt: -13, z: 6 },
};
const LAYERS = 8;

// Two tiny stickers that are just stickers: they fill out the bottom of the bag.
const FILLERS = [
  {
    id: "heart", x: 38, y: 86, size: 9, tilt: 12, z: 7,
    art: <path d="M50 86C22 68 10 54 10 38c0-12 9-21 20-21 9 0 15 5 20 12 5-7 11-12 20-12 11 0 20 9 20 21 0 16-12 30-40 48Z" fill="var(--st-pink)" />,
  },
  {
    id: "star", x: 85, y: 83, size: 8, tilt: -10, z: 7,
    art: <path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3Z" fill="var(--st-butter)" />,
  },
];

// A sticker taken out floats above the bag at this centre and size
const OUT = { x: 52, y: 15, size: 28 };
// The bag's opening (its top edge), in % of the stage width
const BAG_TOP = 30;
// The zip slider's centre can travel between these (% of stage width). Left of the slider
// the bag is open; right of it, closed. All the way left, the bag is shut.
const ZIP_MIN = 12;
const ZIP_MAX = 88;
const ZIP_REST = 52; // half open
const ZIP_STEP = 4; // keyboard step
// The pull tab pivots where it meets the slider; its hole (where the charm hangs) is this far
// down the tab, in % of the stage width
const PULL_PIVOT = 2.8;
const PULL_HOLE = 5.77;
const opennessOf = (zip) => (zip - ZIP_MIN) / (ZIP_MAX - ZIP_MIN);

const place = ({ x, y, size, tilt, z }) => ({
  "--x": x,
  "--y": y,
  "--size": size,
  "--tilt": `${tilt}deg`,
  "--z": z,
  "--depth": z / LAYERS,
});


// A real screenshot, or the project's live demo as a still
function Preview({ preview }) {
  if (!preview) return null;
  if (preview.src) {
    return (
      <figure className="bag__preview">
        <img src={asset(preview.src)} alt={preview.alt ?? ""} />
        {preview.caption && <figcaption>{preview.caption}</figcaption>}
      </figure>
    );
  }
  const project = featuredProjects.find((p) => p.id === preview.project);
  if (!project) return null;
  return (
    <figure className="bag__preview">
      <div className={`bag__preview-still plate plate--${project.id}`}>
        <div className="bag__preview-scale">
          <ProjectCover project={project} />
        </div>
      </div>
      {preview.caption && <figcaption>{preview.caption}</figcaption>}
    </figure>
  );
}

function Cta({ cta }) {
  if (!cta) return null;
  const external = cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className="link-arrow" href={cta.href} {...external}>
      {cta.label}{" "}
      <span className={`button__arrow${cta.external ? " button__arrow--out" : ""}`} aria-hidden="true">
        {cta.external ? "↗" : "→"}
      </span>
    </a>
  );
}

// The sticker bag, as five states:
//   1. Rest: stickers settled in a half-open bag, the room peeking out. Nothing moves.
//   2. Hover: a sticker lifts, grows a little, straightens, and shows its name.
//   3. Drag (mouse and pen): the sticker follows the pointer and leans into the motion; it
//      regains full colour as it clears the opening, and springs to its place on release.
//   4. Selected: out of the bag, with its note, a link and a preview below.
//   5. Return: click it again, press Escape, pick another, or Reset.
// Touch uses taps only, so the page still scrolls under a finger.
// The zip slides too (drag, or arrow keys): closing it tucks the room back inside, and
// taking a sticker out of a closed bag unzips it first. While it's pulled, the tab points
// at the hand pulling it; let go and it drops back. The YL charm hangs from the tab's hole
// and swings as the slider moves.
export default function StickerBag() {
  const reduced = usePrefersReducedMotion();
  const [picked, setPicked] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [zip, setZip] = useState(ZIP_REST);
  const [zipping, setZipping] = useState(false);
  const stageRef = useRef(null);
  const sliderRef = useRef(null);
  const zipDrag = useRef(null);
  // Tab angle (pull) and charm angle (swing), each a small damped spring, run in one loop
  const hand = useRef({ pull: 0, pullV: 0, pullTarget: 0, swing: 0, swingV: 0, raf: 0, nudge: 0 });
  const els = useRef({});
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const current = stickers.find((s) => s.id === picked);
  const openness = opennessOf(zip);

  // Taking a sticker out of a (nearly) shut bag unzips it first
  const pick = (id) => {
    setPicked(id);
    if (id && opennessOf(zip) < 0.3) setZip(ZIP_REST);
  };

  const reset = () => {
    setPicked(null);
    setZip(ZIP_REST);
  };

  // Write the tab angle, where its hole has moved to, and the charm's swing
  const applyHand = useCallback(() => {
    const h = hand.current;
    const el = sliderRef.current;
    if (!el) return;
    const rad = (h.pull * Math.PI) / 180;
    el.style.setProperty("--pull", `${h.pull.toFixed(2)}deg`);
    el.style.setProperty("--hx", `${(-Math.sin(rad) * PULL_HOLE).toFixed(3)}cqw`);
    el.style.setProperty("--hy", `${((Math.cos(rad) - 1) * PULL_HOLE).toFixed(3)}cqw`);
    el.style.setProperty("--swing", `${h.swing.toFixed(2)}deg`);
  }, []);

  const tick = useCallback(() => {
    const h = hand.current;
    h.pullV = (h.pullV + (h.pullTarget - h.pull) * 0.2) * 0.72;
    h.pull += h.pullV;
    h.swingV += -0.06 * h.swing - 0.09 * h.swingV;
    h.swing += h.swingV;
    applyHand();
    const busy =
      zipDrag.current ||
      Math.abs(h.pullTarget - h.pull) > 0.05 ||
      Math.abs(h.pullV) > 0.05 ||
      Math.abs(h.swing) > 0.05 ||
      Math.abs(h.swingV) > 0.05;
    h.raf = busy ? requestAnimationFrame(tick) : 0;
  }, [applyHand]);

  const wake = () => {
    if (!hand.current.raf) hand.current.raf = requestAnimationFrame(tick);
  };

  // Set where the tab should point; with reduced motion it just goes there
  const aimPull = (angle) => {
    const h = hand.current;
    h.pullTarget = angle;
    if (reduced) {
      h.pull = angle;
      h.pullV = 0;
      applyHand();
    } else {
      wake();
    }
  };

  // The slider's sideways motion pushes the charm the other way, as inertia would
  const push = (dx) => {
    if (reduced) return;
    const h = hand.current;
    h.swingV = clamp(h.swingV - dx * 0.5, -6, 6);
    wake();
  };

  // Point the tab from its pivot toward the pointer: the direction of the pull
  const aimAt = (clientX, clientY) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const u = unit();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + PULL_PIVOT * u);
    if (Math.hypot(dx, dy) < 1.5 * u) return; // too close to the pivot to have a direction
    aimPull(clamp((Math.atan2(-dx, dy) * 180) / Math.PI, -115, 115));
  };

  useEffect(() => {
    const h = hand.current;
    return () => {
      cancelAnimationFrame(h.raf);
      clearTimeout(h.nudge);
    };
  }, []);

  // Escape puts the sticker back
  useEffect(() => {
    if (!picked) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setPicked(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [picked]);

  // One percent of the stage width, in px: positions are kept in % of the stage
  const unit = () => (stageRef.current?.getBoundingClientRect().width || 100) / 100;

  const lean = useCallback(() => {
    const d = drag.current;
    if (!d) return;
    d.lean += (d.target - d.lean) * 0.25;
    d.target *= 0.85;
    d.el.style.setProperty("--lean", `${d.lean.toFixed(2)}deg`);
    d.raf = requestAnimationFrame(lean);
  }, []);

  const endDrag = (cancelled) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    cancelAnimationFrame(d.raf);
    if (!d.moved) return; // a plain click: onClick handles it
    suppressClick.current = true;
    if (!cancelled) {
      const u = unit();
      const x = d.origin.x + d.mx / u;
      const y = d.origin.y + d.my / u;
      const inBag = y > BAG_TOP + 4 && x > 7 && x < 93;
      if (!inBag) pick(d.id);
      else if (picked === d.id) setPicked(null);
    }
    // Drop the drag offset; the transition springs the sticker to wherever it now belongs
    ["--mx", "--my", "--lean", "--sat"].forEach((prop) => d.el.style.removeProperty(prop));
    setDragging(null);
  };

  const onPointerDown = (id) => (event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    const el = els.current[id];
    try {
      el.setPointerCapture(event.pointerId);
    } catch (error) {
      // Some synthetic or already-released pointers can't be captured; dragging still works
    }
    drag.current = {
      id,
      el,
      origin: picked === id ? OUT : IN_BAG[id],
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      mx: 0,
      my: 0,
      moved: false,
      lean: 0,
      target: 0,
      raf: 0,
    };
  };

  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d) return;
    const mx = event.clientX - d.startX;
    const my = event.clientY - d.startY;
    if (!d.moved) {
      if (Math.hypot(mx, my) < 5) return;
      d.moved = true;
      setDragging(d.id);
      if (!reduced) d.raf = requestAnimationFrame(lean);
    }
    d.mx = mx;
    d.my = my;
    d.target = clamp((event.clientX - d.lastX) * 1.6, -14, 14);
    d.lastX = event.clientX;
    d.el.style.setProperty("--mx", `${mx}px`);
    d.el.style.setProperty("--my", `${my}px`);
    // Muted like the stickers under the plastic, then full colour once clear of the opening
    const y = d.origin.y + my / unit();
    const t = clamp((BAG_TOP + 6 - y) / 14, 0, 1);
    d.el.style.setProperty("--sat", (0.8 + 0.2 * t).toFixed(3));
  };

  const onClick = (id) => () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    pick(picked === id ? null : id);
  };

  // ---------- The zip ----------
  const onZipDown = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch (error) {
      // As above: capture is a nicety, not a requirement
    }
    zipDrag.current = { startX: event.clientX, lastX: event.clientX, startZip: zip };
    setZipping(true);
  };

  const onZipMove = (event) => {
    const d = zipDrag.current;
    if (!d) return;
    setZip(clamp(d.startZip + (event.clientX - d.startX) / unit(), ZIP_MIN, ZIP_MAX));
    push(event.clientX - d.lastX);
    aimAt(event.clientX, event.clientY);
    d.lastX = event.clientX;
  };

  // Let go: the tab drops back to hanging straight down
  const onZipUp = () => {
    zipDrag.current = null;
    setZipping(false);
    aimPull(0);
  };

  const onZipKey = (event) => {
    const moves = {
      ArrowRight: ZIP_STEP,
      ArrowUp: ZIP_STEP,
      ArrowLeft: -ZIP_STEP,
      ArrowDown: -ZIP_STEP,
      Home: ZIP_MIN - zip,
      End: ZIP_MAX - zip,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = clamp(zip + moves[event.key], ZIP_MIN, ZIP_MAX);
    if (next === zip) return;
    // A keyboard pull: the tab leans the way the slider goes, then drops back
    const way = next > zip ? 1 : -1;
    push(3 * way);
    aimPull(-40 * way);
    clearTimeout(hand.current.nudge);
    hand.current.nudge = setTimeout(() => aimPull(0), 220);
    setZip(next);
  };

  return (
    <figure className="bag">
      <div
        ref={stageRef}
        className={`bag__stage${picked ? " has-picked" : ""}${dragging ? " is-dragging" : ""}${zipping ? " is-zipping" : ""}`}
        style={{ "--zip": zip, "--open": openness }}
      >
        <p className="bag__hint">A little bit of me, in stickers.</p>
        <svg className="bag__arrow" viewBox="0 0 100 96" aria-hidden="true" focusable="false">
          <path d="M33.5 11.8c4.6.4 8.2 2.6 10 6.4 1 2.2 1.2 4.6.8 7.2" />
          <path d="M42.4 23.6l1.9 2.4 2.2-2" />
        </svg>

        <div className="bag__ground" aria-hidden="true" />
        <div className="bag__back" aria-hidden="true" />

        <div aria-hidden="true">
          {FILLERS.map((filler) => (
            <span key={filler.id} className="sticker sticker--filler" style={place(filler)}>
              <svg viewBox="0 0 100 100" focusable="false">{filler.art}</svg>
            </span>
          ))}
        </div>

        <ul className="bag__stickers" aria-label="Things I’m good at">
          {stickers.map((sticker) => {
            const at = IN_BAG[sticker.id];
            const isOut = picked === sticker.id;
            return (
              <li key={sticker.id}>
                <button
                  ref={(el) => { els.current[sticker.id] = el; }}
                  type="button"
                  className={`sticker sticker--${sticker.id}${isOut ? " is-out" : ""}${dragging === sticker.id ? " is-dragging" : ""}`}
                  style={{
                    ...place(at),
                    "--dx": OUT.x - at.x,
                    "--dy": OUT.y - at.y,
                    "--scale": OUT.size / at.size,
                  }}
                  aria-pressed={isOut}
                  aria-controls="bag-note"
                  onClick={onClick(sticker.id)}
                  onPointerDown={onPointerDown(sticker.id)}
                  onPointerMove={onPointerMove}
                  onPointerUp={() => endDrag(false)}
                  onPointerCancel={() => endDrag(true)}
                >
                  <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">{ART[sticker.id]}</svg>
                  <span className="sticker__label" aria-hidden="true">{sticker.label}</span>
                  <span className="sr-only">{sticker.title}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* The bag's front: frosted PVC with a sealed double edge, a half-open zip and a
            shine. It lets clicks through to the stickers behind it. */}
        <div className="bag__front" aria-hidden="true">
          <span className="bag__grain" />
          <span className="bag__seal" />
          <span className="bag__mouth" />
          <span className="bag__zip bag__zip--open" />
          <span className="bag__zip bag__zip--closed" />
          <span className="bag__shine" />
        </div>

        {/* The zip slider, its pull tab, and a little YL charm hanging from the tab's hole.
            It's a real slider: drag it, or use the arrow keys. */}
        <div
          ref={sliderRef}
          className="bag__slider"
          role="slider"
          tabIndex={0}
          aria-label="Bag zip"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(openness * 100)}
          aria-valuetext={openness < 0.02 ? "Closed" : `${Math.round(openness * 100)}% open`}
          onPointerEnter={() => push(2)}
          onPointerDown={onZipDown}
          onPointerMove={onZipMove}
          onPointerUp={onZipUp}
          onPointerCancel={onZipUp}
          onKeyDown={onZipKey}
        >
          <span className="bag__pull" aria-hidden="true" />
          <span className="bag__charm" aria-hidden="true">
            <span className="bag__ring" />
            <span className="bag__tag">YL</span>
          </span>
          <span className="bag__zip-label" aria-hidden="true">Drag the zip</span>
        </div>
      </div>

      <figcaption id="bag-note" className="bag__note" aria-live="polite">
        {current ? (
          <div key={current.id} className="bag__note-body bag__note-body--picked">
            <Preview preview={current.preview} />
            <div className="bag__note-text">
              <p className="bag__note-title">{current.title}</p>
              <p>{current.body}</p>
              <div className="bag__note-actions">
                <Cta cta={current.cta} />
                <button type="button" className="bag__reset" onClick={reset}>
                  Reset <span aria-hidden="true">↺</span>
                </button>
              </div>
              <p className="bag__note-tip">Click the sticker or press Esc to put it back.</p>
            </div>
          </div>
        ) : (
          <div className="bag__note-body">
            <p className="bag__note-title">Pick a sticker</p>
            <p>Drag one out or tap to explore my work.</p>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
