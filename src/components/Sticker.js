import "./Sticker.css";

// Sticker art: flat, soft shapes with no outlines, drawn on a 100×100 box. The white
// die-cut edge is added in CSS so every sticker gets the same border.
export const ART = {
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
  // A folded map with a route and a pin: the Career Path Map
  map: (
    <>
      <path d="M10 24 36 14 64 24 90 14 90 76 64 86 36 76 10 86Z" fill="var(--st-mint)" />
      <path d="M36 14 64 24 64 86 36 76Z" fill="var(--st-cream)" />
      <path d="M20 68C30 54 42 62 50 50S66 40 70 36" fill="none" stroke="var(--st-sage-deep)" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0.5 8" />
      <path d="M74 48c-9-10-13-16-13-22a13 13 0 0 1 26 0c0 6-4 12-13 22Z" fill="var(--st-plum)" />
      <circle cx="74" cy="26" r="5" fill="var(--st-cream)" />
    </>
  ),
  // The two fillers at the bottom of the bag, and small marks elsewhere on the page
  heart: <path d="M50 86C22 68 10 54 10 38c0-12 9-21 20-21 9 0 15 5 20 12 5-7 11-12 20-12 11 0 20 9 20 21 0 16-12 30-40 48Z" fill="var(--st-pink)" />,
  star: <path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3Z" fill="var(--st-butter)" />,
};

// A sticker outside the bag: the same art and die-cut edge, pressed flat onto the page.
// Decorative, so it's hidden from assistive tech; `tilt` in degrees.
export default function Sticker({ id, tilt = 0, className = "" }) {
  if (!ART[id]) return null;
  return (
    <span className={`sticker-mark ${className}`.trim()} style={{ "--tilt": `${tilt}deg` }} aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">{ART[id]}</svg>
    </span>
  );
}
