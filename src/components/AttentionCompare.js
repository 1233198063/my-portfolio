import { useId, useRef, useState } from "react";
import "./AttentionCompare.css";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Predicted attention as blobs: centre, radius and strength, on an 800×500 scene.
// Illustrative sample data, not output from the real platform.
const HEAT = {
  before: [
    { x: 150, y: 175, r: 62, a: 0.55 },
    { x: 300, y: 255, r: 58, a: 0.5 },
    { x: 435, y: 330, r: 52, a: 0.55 },
    { x: 240, y: 360, r: 46, a: 0.45 },
    { x: 480, y: 190, r: 52, a: 0.5 },
    { x: 120, y: 300, r: 44, a: 0.4 },
    { x: 655, y: 300, r: 40, a: 0.3 },
  ],
  after: [
    { x: 668, y: 215, r: 96, a: 0.95 },
    { x: 300, y: 110, r: 66, a: 0.75 },
    { x: 300, y: 248, r: 58, a: 0.6 },
    { x: 690, y: 300, r: 50, a: 0.5 },
    { x: 180, y: 335, r: 36, a: 0.25 },
  ],
};

// Products on the shelves. Before: mixed and tagged everywhere; after: grouped by colour.
const shelfRow = (y, h, order) =>
  order.map((c, i) => ({ x: 100 + i * 70, y: y - h, w: 52, h, color: `var(${c})` }));
const PRODUCTS = {
  before: [
    ...shelfRow(200, 62, ["--st-pink", "--st-mint", "--st-butter", "--st-lilac", "--st-sage", "--st-rose"]),
    ...shelfRow(290, 56, ["--st-sage", "--st-rose", "--st-lilac", "--st-butter", "--st-pink", "--st-mint"]),
    ...shelfRow(380, 60, ["--st-butter", "--st-lilac", "--st-pink", "--st-mint", "--st-rose", "--st-sage"]),
  ],
  after: [
    ...shelfRow(200, 62, ["--st-lilac", "--st-lilac", "--st-lilac", "--st-pink", "--st-pink", "--st-pink"]),
    ...shelfRow(290, 56, ["--st-mint", "--st-mint", "--st-sage", "--st-sage", "--st-sage", "--st-mint"]),
    ...shelfRow(380, 60, ["--st-butter", "--st-butter", "--st-butter", "--st-rose", "--st-rose", "--st-rose"]),
  ],
};
// Small shelf-talker tags that crowd the "before" display
const TAGS = [
  { x: 128, y: 196 }, { x: 268, y: 196 }, { x: 410, y: 196 },
  { x: 198, y: 286 }, { x: 340, y: 286 }, { x: 470, y: 286 },
  { x: 150, y: 376 }, { x: 300, y: 376 }, { x: 440, y: 376 },
];

function Scene({ variant, heat, gradientId }) {
  const after = variant === "after";
  return (
    <svg className="attn__scene" viewBox="0 0 800 500" aria-hidden="true" focusable="false">
      <rect width="800" height="500" fill="var(--attn-wall)" />
      <rect y="420" width="800" height="80" fill="var(--attn-floor)" />
      {/* Light from a window on the left */}
      <path d="M0 0h190L60 420H0Z" fill="#fff" opacity="0.28" />

      {/* Shelf unit */}
      <rect x="80" y="120" width="440" height="300" rx="4" fill="var(--attn-shelf-back)" />
      <rect x="72" y="112" width="14" height="310" fill="var(--room-wood)" />
      <rect x="514" y="112" width="14" height="310" fill="var(--room-wood)" />
      {[200, 290, 380].map((y) => (
        <rect key={y} x="72" y={y} width="456" height="9" fill="var(--room-wood-dark)" />
      ))}
      {PRODUCTS[variant].map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="6" fill={p.color} />
          <rect x={p.x + 8} y={p.y + p.h * 0.35} width={p.w - 16} height={p.h * 0.22} rx="3" fill="#fff" opacity="0.7" />
        </g>
      ))}

      {after ? (
        <>
          {/* One clear header sign above the shelf */}
          <rect x="190" y="88" width="220" height="38" rx="5" fill="var(--st-plum)" />
          <text x="300" y="113" textAnchor="middle" className="attn__sign">NEW SEASON</text>
          {/* A big poster at eye level */}
          <rect x="664" y="330" width="8" height="90" fill="var(--room-wood-dark)" />
          <rect x="590" y="130" width="160" height="210" rx="8" fill="var(--st-plum)" />
          <circle cx="670" cy="215" r="46" fill="var(--st-pink)" />
          <rect x="626" y="208" width="88" height="14" rx="7" fill="#fff" opacity="0.85" />
          <text x="670" y="302" textAnchor="middle" className="attn__sign">20% OFF</text>
        </>
      ) : (
        <>
          {/* Clutter: a tag on every shelf, a small poster low and off to the side */}
          {TAGS.map((t, i) => (
            <rect key={i} x={t.x} y={t.y} width="22" height="14" rx="2" fill={i % 2 ? "var(--st-butter)" : "var(--st-rose)"} transform={`rotate(${(i % 3) * 6 - 6} ${t.x} ${t.y})`} />
          ))}
          <rect x="652" y="360" width="6" height="60" fill="var(--room-wood-dark)" />
          <rect x="610" y="262" width="92" height="104" rx="6" fill="var(--attn-poster-dull)" />
          <rect x="624" y="282" width="64" height="8" rx="4" fill="#fff" opacity="0.7" />
          <rect x="624" y="298" width="44" height="8" rx="4" fill="#fff" opacity="0.55" />
          <text x="656" y="348" textAnchor="middle" className="attn__sign attn__sign--small">SALE</text>
        </>
      )}

      {heat && (
        <g className="attn__heat">
          {HEAT[variant].map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={`url(#${gradientId})`} opacity={b.a} />
          ))}
        </g>
      )}
    </svg>
  );
}

// A real photo (and its attention map) once provided, otherwise the drawn scene
function Side({ variant, images, heat, gradientId }) {
  const side = images?.[variant];
  if (side?.scene) {
    return (
      <div className="attn__photo">
        <img src={asset(side.scene)} alt="" />
        {heat && side.heat && <img className="attn__photo-heat" src={asset(side.heat)} alt="" />}
      </div>
    );
  }
  return <Scene variant={variant} heat={heat} gradientId={gradientId} />;
}

// Before / after, with predicted attention on top: drag the divider (or use the arrow keys)
// to compare, and switch the attention map off to see the display itself.
export default function AttentionCompare({ images, interactive = true }) {
  const [split, setSplit] = useState(50);
  const [heat, setHeat] = useState(true);
  const stageRef = useRef(null);
  const dragging = useRef(false);
  const gradientId = `attn-heat-${useId().replace(/:/g, "")}`;

  const moveTo = (clientX) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    setSplit(clamp(((clientX - rect.left) / rect.width) * 100, 4, 96));
  };

  const onPointerDown = (event) => {
    if (!interactive || event.button !== 0) return;
    dragging.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch (error) {
      // Capture is a nicety; the drag still works without it
    }
    moveTo(event.clientX);
  };

  const onKeyDown = (event) => {
    const moves = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    setSplit((value) => clamp(value + moves[event.key], 4, 96));
  };

  return (
    <div className={`attn${interactive ? "" : " is-still"}`}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id={gradientId}>
            <stop offset="0%" stopColor="#ff2d1a" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#ffb21a" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f3ee3c" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#3ccf86" stopOpacity="0.38" />
            <stop offset="86%" stopColor="#3b7bff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3b7bff" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <div
        ref={stageRef}
        className="attn__stage"
        style={{ "--split": `${split}%` }}
        onPointerDown={onPointerDown}
        onPointerMove={(event) => dragging.current && moveTo(event.clientX)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <div className="attn__layer attn__layer--before">
          <Side variant="before" images={images} heat={heat} gradientId={gradientId} />
        </div>
        <div className="attn__layer attn__layer--after">
          <Side variant="after" images={images} heat={heat} gradientId={gradientId} />
        </div>

        <span className="attn__tag attn__tag--before">Before</span>
        <span className="attn__tag attn__tag--after">After</span>

        <div
          className="attn__divider"
          role={interactive ? "slider" : undefined}
          tabIndex={interactive ? 0 : undefined}
          aria-label={interactive ? "Compare before and after" : undefined}
          aria-valuemin={interactive ? 0 : undefined}
          aria-valuemax={interactive ? 100 : undefined}
          aria-valuenow={interactive ? Math.round(split) : undefined}
          aria-valuetext={interactive ? `${Math.round(split)}% before, ${100 - Math.round(split)}% after` : undefined}
          onKeyDown={interactive ? onKeyDown : undefined}
        >
          <span className="attn__handle" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
          </span>
        </div>
      </div>

      {interactive && (
        <div className="attn__bar">
          <button
            type="button"
            role="switch"
            aria-checked={heat}
            className={`attn__switch${heat ? " is-on" : ""}`}
            onClick={() => setHeat((value) => !value)}
          >
            <span className="attn__switch-track" aria-hidden="true"><span /></span>
            Attention map
          </button>
          <span className="attn__legend" aria-hidden="true">
            low <i /> high
          </span>
        </div>
      )}
    </div>
  );
}
