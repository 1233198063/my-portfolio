import { useId } from "react";
import "./CareerPathMap.css";

// The Career Path Map as the product draws it: where you are on the left, the roles you could
// move to fanning out to the right, and one route highlighted through them. Each kind of move
// has its own colour and mark: a step up, a lateral move, a switch of track.
// Coordinates are in a 620 × 410 sheet; the labels are sized to stay legible on the home card.

const KIND = {
  up: { className: "cpath__node--up", label: "Step up" },
  lateral: { className: "cpath__node--lateral", label: "Lateral move" },
  switch: { className: "cpath__node--switch", label: "Career switch" },
};

const ROLES = [
  { id: "crna", kind: "up", x: 210, y: 64, lines: ["Certified", "Registered Nurse", "Anesthetist"], onRoute: true },
  { id: "oncology", kind: "lateral", x: 210, y: 200, lines: ["Oncology Nurse", "Practitioner"] },
  { id: "pa", kind: "switch", x: 210, y: 336, lines: ["Physician Assistant"] },
  { id: "chief", kind: "up", x: 360, y: 350, lines: ["Chief CRNA"], onRoute: true },
  { id: "director", kind: "up", x: 500, y: 200, lines: ["Director of", "Anesthesia", "Services"], onRoute: true, labelSide: "right" },
];

// Roles further out, not yet in reach: drawn as faint empty stops
const GHOSTS = [
  { kind: "lateral", x: 360, y: 32 },
  { kind: "switch", x: 360, y: 200 },
];

// Other ways through the map, in pencil
const ALTERNATIVES = [
  "M112 200 H190",
  "M112 203 C140 210 156 240 164 280 C171 316 184 336 190 336",
  "M230 200 C290 200 360 160 360 54",
  "M382 32 C455 32 500 80 500 178",
  "M230 336 C310 336 360 326 360 222",
  "M382 200 H478",
];

// The highlighted route: Nurse Practitioner → CRNA → Chief CRNA → Director
const ROUTE =
  "M80 200 C104 196 121 180 127 140 C133 98 150 64 210 64 C290 62 340 100 352 170 C360 215 360 280 360 350 C430 350 500 305 500 200";

function Mark({ kind }) {
  if (kind === "up") return <path d="M-6 6 L6 -6 M-1 -6 H6 V1" />;
  if (kind === "lateral") return <path d="M-8 0 H8 M-4 -4 L-8 0 L-4 4 M4 -4 L8 0 L4 4" />;
  return <path d="M-8 -5 C-2 -5 2 5 8 5 M-8 5 C-2 5 2 -5 8 -5 M5 -8 L8 -5 L5 -2 M5 2 L8 5 L5 8" />;
}

function Role({ role }) {
  const right = role.labelSide === "right";
  const lineHeight = 17;
  const top = right ? role.y - ((role.lines.length - 1) * lineHeight) / 2 : role.y + 40;
  return (
    <g className={`cpath__node ${KIND[role.kind].className}${role.onRoute ? " is-on-route" : ""}`}>
      <circle className="cpath__ring" cx={role.x} cy={role.y} r={23} />
      <circle className="cpath__disc" cx={role.x} cy={role.y} r={19} />
      <g className="cpath__mark" transform={`translate(${role.x} ${role.y})`}>
        <Mark kind={role.kind} />
      </g>
      <text className="cpath__label" x={right ? role.x + 32 : role.x} y={top} textAnchor={right ? "start" : "middle"}>
        {role.lines.map((line, i) => (
          <tspan key={line} x={right ? role.x + 32 : role.x} dy={i === 0 ? 0 : lineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export default function CareerPathMap() {
  const clip = `cpath-you-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className="cpath"
      viewBox="0 0 620 410"
      role="img"
      aria-label="A career path map. From Nurse Practitioner, three kinds of move: a step up to Certified Registered Nurse Anesthetist, a lateral move to Oncology Nurse Practitioner, or a switch to Physician Assistant. The highlighted route steps up through Chief CRNA to Director of Anesthesia Services."
    >
      <defs>
        <clipPath id={clip}>
          <circle cx={72} cy={200} r={40} />
        </clipPath>
      </defs>

      <g className="cpath__alternatives">
        {ALTERNATIVES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {GHOSTS.map((ghost) => (
        <circle key={`${ghost.x}-${ghost.y}`} className={`cpath__ghost ${KIND[ghost.kind].className}`} cx={ghost.x} cy={ghost.y} r={21} />
      ))}

      {/* A soft halo under the route, then the route itself */}
      <path className="cpath__route-glow" d={ROUTE} />
      <path className="cpath__route" d={ROUTE} />

      {/* You are here */}
      <g className="cpath__you">
        <circle className="cpath__you-ground" cx={72} cy={200} r={40} />
        <g clipPath={`url(#${clip})`}>
          <circle className="cpath__you-figure" cx={72} cy={190} r={13} />
          <path className="cpath__you-figure" d="M44 240 C44 220 56 210 72 210 C88 210 100 220 100 240 Z" />
        </g>
        <text className="cpath__label is-strong" x={72} y={262} textAnchor="middle">Nurse Practitioner</text>
        <text className="cpath__here" x={72} y={280} textAnchor="middle">you are here</text>
      </g>

      {ROLES.map((role) => (
        <Role key={role.id} role={role} />
      ))}
    </svg>
  );
}
