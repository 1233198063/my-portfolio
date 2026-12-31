import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import "./Demos.css";

// Room Atelier in miniature. Edit is the CAD side: a true plan with grid and wall
// snapping, dimension lines to the walls and a rule-based layout check. Preview turns
// the same boxes into a lit 3D view: every face is projected from the data below, and
// the camera tilts from the plan into 3D. Units are cm, with the app's coordinates:
// x from the left wall, z from the back wall, y up.

const W = 420;
const D = 360;
const H = 240;
const T = 10; // wall thickness
const CUT = 12; // the front and right walls are cut down so the room can be seen
const GRID = 10;
const WALL_SNAP = 6; // an edge this close to a wall sticks flush to it
const MIN_HIT = 32; // px: past WCAG 2.5.8's 24, short of 44 so the chair's target stays off the desk
const DOOR = { x: 40, width: 90 }; // front wall, hinged at x, swinging into the room
const WINDOW = { x0: 285, x1: 395, sill: 90, head: 210 };
const WARDROBE_CLEARANCE = 60;
const TWEEN_MS = 1200;
const DEG = Math.PI / 180;

const box = (x0, x1, y0, y1, z0, z1, mat) => ({ x0, x1, y0, y1, z0, z1, mat });
const ball = (x, y, z, r, mat) => ({ ball: true, x, y, z, r, mat });

// Walls are split around the window, as in the app (no boolean geometry).
const WALLS = [
  box(-T, WINDOW.x0, 0, H, -T, 0, "wall"),
  box(WINDOW.x1, W + T, 0, H, -T, 0, "wall"),
  box(WINDOW.x0, WINDOW.x1, 0, WINDOW.sill, -T, 0, "wall"),
  box(WINDOW.x0, WINDOW.x1, WINDOW.head, H, -T, 0, "wall"),
  box(WINDOW.x0, WINDOW.x1, WINDOW.sill, WINDOW.head, -6, -5, "glass"),
  box(339, 341, WINDOW.sill, WINDOW.head, -5, -2, "wood"),
  box(-T, 0, 0, H, 0, D, "wall"),
  box(W, W + T, 0, CUT, 0, D, "wall"),
  box(-T, DOOR.x, 0, CUT, D, D + T, "wall"),
  box(DOOR.x + DOOR.width, W + T, 0, CUT, D, D + T, "wall"),
];

// Each piece is a footprint (w along x, d along z) placed by its back-left corner,
// built from a few boxes in local coordinates.
const PIECES = [
  {
    id: "bed", name: "Bed", w: 160, d: 205, x: 130, z: 0,
    parts: [
      box(0, 160, 0, 100, 0, 8, "wood"),
      box(0, 160, 0, 30, 8, 205, "wood"),
      box(5, 155, 30, 52, 10, 200, "textile"),
      box(16, 74, 52, 62, 16, 50, "textile"),
      box(86, 144, 52, 62, 16, 50, "textile"),
      box(5, 155, 52, 55, 140, 178, "accent"),
    ],
  },
  {
    id: "nightstand", name: "Nightstand", w: 45, d: 40, x: 300, z: 0,
    parts: [box(0, 45, 0, 52, 0, 40, "wood")],
  },
  {
    id: "wardrobe", name: "Wardrobe", w: 58, d: 100, x: 0, z: 40,
    parts: [
      box(0, 58, 0, 200, 0, 49.6, "wood"),
      box(0, 58, 0, 200, 50.4, 100, "wood"),
      box(58, 59.5, 100, 130, 44, 46, "dark"),
      box(58, 59.5, 100, 130, 54, 56, "dark"),
    ],
  },
  {
    id: "desk", name: "Desk", w: 60, d: 120, x: 360, z: 190,
    parts: [
      box(2, 6, 0, 71, 2, 6, "dark"),
      box(54, 58, 0, 71, 2, 6, "dark"),
      box(2, 6, 0, 71, 114, 118, "dark"),
      box(54, 58, 0, 71, 114, 118, "dark"),
      box(0, 60, 71, 75, 0, 120, "wood"),
    ],
  },
  {
    id: "chair", name: "Chair", w: 46, d: 46, x: 310, z: 227,
    parts: [
      box(2, 6, 0, 42, 2, 6, "dark"),
      box(40, 44, 0, 42, 2, 6, "dark"),
      box(2, 6, 0, 42, 40, 44, "dark"),
      box(40, 44, 0, 42, 40, 44, "dark"),
      box(1, 45, 42, 46, 1, 45, "wood"),
      box(1, 5, 46, 88, 3, 43, "wood"),
    ],
  },
  {
    id: "plant", name: "Plant", w: 44, d: 44, x: 370, z: 10,
    parts: [
      box(8, 36, 0, 30, 8, 36, "pot"),
      box(20, 24, 30, 62, 20, 24, "dark"),
      ball(22, 78, 22, 20, "leaf"),
      ball(13, 98, 27, 14, "leaf"),
      ball(30, 104, 16, 13, "leaf"),
    ],
  },
].map((piece) => ({
  ...piece,
  h: Math.max(...piece.parts.map((part) => (part.ball ? part.y + part.r : part.y1))),
}));

const START = Object.fromEntries(PIECES.map((p) => [p.id, { x: p.x, z: p.z }]));

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const easeInOut = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const pts = (list) => list.map(([u, v]) => `${u.toFixed(1)},${v.toFixed(1)}`).join(" ");

// Corners the view is fitted to: the floor and the two full-height walls.
const FIT = [
  [-T, 0, -T], [W + T, 0, -T], [W + T, 0, D + T], [-T, 0, D + T],
  [-T, H, -T], [W + T, H, -T], [W + T, H, 0], [-T, H, 0], [-T, H, D], [0, H, D],
];

// An orthographic camera. t = 0 is the plan (straight down, back wall at the top);
// t = 1 is the preview, turned 32° and looking down at 36°.
function makeCamera(t, size) {
  const yaw = lerp(0, 32, t) * DEG;
  const pitch = lerp(90, 36, t) * DEG;
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const view = (x, y, z) => {
    const near = x * sy + z * cy; // distance toward the camera across the floor
    return [x * cy - z * sy, near * sp - y * cp, near * cp + y * sp];
  };

  let [u0, u1, v0, v1] = [Infinity, -Infinity, Infinity, -Infinity];
  FIT.forEach(([x, y, z]) => {
    const [u, v] = view(x, y, z);
    [u0, u1, v0, v1] = [Math.min(u0, u), Math.max(u1, u), Math.min(v0, v), Math.max(v1, v)];
  });
  // The plan leaves room for the overall dimensions; the depth label is wide, so more at the sides.
  const [mx, my] = [lerp(46, 12, t), lerp(30, 12, t)];
  const s = Math.max(0.05, Math.min((size.w - 2 * mx) / (u1 - u0), (size.h - 2 * my) / (v1 - v0)));
  const ox = size.w / 2 - (s * (u0 + u1)) / 2;
  const oy = size.h / 2 - (s * (v0 + v1)) / 2;

  return {
    t,
    s,
    project: (x, y, z) => {
      const [u, v, depth] = view(x, y, z);
      return [ox + s * u, oy + s * v, depth];
    },
    // Only meaningful in the plan, where the screen is the floor.
    toFloor: (px, py) => ({ x: (px - ox) / s, z: (py - oy) / s }),
  };
}

function sceneItems(positions) {
  const items = WALLS.map((wall) => ({ ...wall, piece: null }));
  PIECES.forEach((piece) => {
    const { x, z } = positions[piece.id];
    piece.parts.forEach((part) => {
      if (part.ball) {
        const [cx, cz] = [part.x + x, part.z + z];
        items.push({
          ...part, x: cx, z: cz, piece: piece.id,
          x0: cx - part.r, x1: cx + part.r, y0: part.y - part.r, y1: part.y + part.r,
          z0: cz - part.r, z1: cz + part.r,
        });
      } else {
        items.push({ ...part, x0: part.x0 + x, x1: part.x1 + x, z0: part.z0 + z, z1: part.z1 + z, piece: piece.id });
      }
    });
  });
  return items;
}

// A plane between two boxes decides which one is farther from the camera: the lower,
// the further left or the further back one. -1: a is behind b, 1: b is behind a, 0: they intersect.
function behind(a, b) {
  const e = 0.01;
  if (a.y1 <= b.y0 + e) return -1;
  if (b.y1 <= a.y0 + e) return 1;
  if (a.x1 <= b.x0 + e) return -1;
  if (b.x1 <= a.x0 + e) return 1;
  if (a.z1 <= b.z0 + e) return -1;
  if (b.z1 <= a.z0 + e) return 1;
  return 0;
}

function screenBox(item, cam) {
  if (item.ball) {
    const [u, v] = cam.project(item.x, item.y, item.z);
    const r = item.r * cam.s;
    return [u - r, v - r, u + r, v + r];
  }
  let [u0, v0, u1, v1] = [Infinity, Infinity, -Infinity, -Infinity];
  [item.x0, item.x1].forEach((x) => [item.y0, item.y1].forEach((y) => [item.z0, item.z1].forEach((z) => {
    const [u, v] = cam.project(x, y, z);
    [u0, v0, u1, v1] = [Math.min(u0, u), Math.min(v0, v), Math.max(u1, u), Math.max(v1, v)];
  })));
  return [u0, v0, u1, v1];
}

// Painter's algorithm: draw back to front. Boxes that overlap on screen are ordered by a
// separating plane, everything else by depth. A cycle (only possible when pieces are
// pushed into each other) falls back to depth.
function paintOrder(items, cam) {
  const n = items.length;
  const boxes = items.map((item) => screenBox(item, cam));
  const depth = items.map((it) => cam.project((it.x0 + it.x1) / 2, (it.y0 + it.y1) / 2, (it.z0 + it.z1) / 2)[2]);
  const next = items.map(() => []);
  const waiting = new Array(n).fill(0);
  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      const [a, b] = [boxes[i], boxes[j]];
      if (a[2] <= b[0] + 0.5 || b[2] <= a[0] + 0.5 || a[3] <= b[1] + 0.5 || b[3] <= a[1] + 0.5) continue;
      const order = behind(items[i], items[j]);
      if (order < 0) {
        next[i].push(j);
        waiting[j] += 1;
      } else if (order > 0) {
        next[j].push(i);
        waiting[i] += 1;
      }
    }
  }

  const drawn = new Array(n).fill(false);
  const result = [];
  while (result.length < n) {
    let pick = -1;
    let ready = false;
    for (let i = 0; i < n; i += 1) {
      if (drawn[i]) continue;
      const free = waiting[i] <= 0;
      if (pick < 0 || (free && !ready) || (free === ready && depth[i] < depth[pick])) {
        pick = i;
        ready = free;
      }
    }
    drawn[pick] = true;
    result.push(items[pick]);
    next[pick].forEach((j) => { waiting[j] -= 1; });
  }
  return result;
}

// The faces the camera can see: the top, and once the view tilts, the front (+z) and right (+x).
function faces(item, cam) {
  const P = cam.project;
  const { x0, x1, y0, y1, z0, z1 } = item;
  const top = ["top", [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)]];
  if (cam.t < 0.001) return [top];
  return [
    ["front", [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]],
    ["side", [P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1)]],
    top,
  ];
}

const footprint = (piece, pos) => ({ x0: pos.x, z0: pos.z, x1: pos.x + piece.w, z1: pos.z + piece.d });

// Grid snapping on the piece's left/back edge; an edge within WALL_SNAP of a wall goes flush.
function snap(value, size, room, free) {
  let v = free ? Math.round(value) : Math.round(value / GRID) * GRID;
  if (!free && Math.abs(value) < WALL_SNAP) v = 0;
  if (!free && Math.abs(room - size - value) < WALL_SNAP) v = room - size;
  return clamp(v, 0, room - size);
}

// A few of the app's layout rules, each reporting the measured numbers.
function checkLayout(positions, selected) {
  const rects = PIECES.map((p) => ({ ...footprint(p, positions[p.id]), id: p.id, name: p.name }));
  const issues = [];

  rects.forEach((first, i) => rects.slice(i + 1).forEach((second) => {
    const ox = Math.min(first.x1, second.x1) - Math.max(first.x0, second.x0);
    const oz = Math.min(first.z1, second.z1) - Math.max(first.z0, second.z0);
    if (ox <= 0.5 || oz <= 0.5) return;
    const [a, b] = second.id === selected ? [second, first] : [first, second];
    issues.push({
      ids: [a.id, b.id],
      text: `${a.name} overlaps the ${b.name.toLowerCase()} by ${Math.round(ox)} × ${Math.round(oz)} cm`,
    });
  }));

  // The door sweeps a quarter circle in front of its hinge.
  const [hx, hz, r] = [DOOR.x, D, DOOR.width];
  rects.forEach((a) => {
    const [cx0, cx1] = [Math.max(a.x0, hx), Math.min(a.x1, hx + r)];
    const [cz0, cz1] = [Math.max(a.z0, hz - r), Math.min(a.z1, hz)];
    if (cx0 >= cx1 || cz0 >= cz1) return;
    const reach = Math.hypot(clamp(hx, cx0, cx1) - hx, clamp(hz, cz0, cz1) - hz);
    if (reach < r - 0.5) {
      issues.push({ ids: [a.id], text: `${a.name} blocks the door swing by ${Math.round(r - reach)} cm` });
    }
  });

  // The wardrobe's doors open toward +x and need room in front of them.
  const wardrobe = rects.find((a) => a.id === "wardrobe");
  const clear = rects.reduce((gap, b) => {
    const facing = b !== wardrobe && Math.min(wardrobe.z1, b.z1) - Math.max(wardrobe.z0, b.z0) > 0
      && b.x0 >= wardrobe.x1 - 0.5;
    return facing ? Math.min(gap, b.x0 - wardrobe.x1) : gap;
  }, W - wardrobe.x1);
  if (clear < WARDROBE_CLEARANCE) {
    issues.push({
      ids: ["wardrobe"],
      text: `Wardrobe doors need ${WARDROBE_CLEARANCE} cm to open; ${Math.max(0, Math.round(clear))} cm clear`,
    });
  }
  return issues;
}

function Dim({ a, b, label, className = "" }) {
  const [[ax, ay], [bx, by]] = [a, b];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  const [nx, ny] = [(-(by - ay) / len) * 4, ((bx - ax) / len) * 4]; // half a tick, across the line
  const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
  const width = label.length * 7.3 + 10; // 12px mono
  return (
    <g className={`rp-dim ${className}`.trim()}>
      <line x1={ax} y1={ay} x2={bx} y2={by} />
      <line x1={ax - nx} y1={ay - ny} x2={ax + nx} y2={ay + ny} />
      <line x1={bx - nx} y1={by - ny} x2={bx + nx} y2={by + ny} />
      <rect x={mx - width / 2} y={my - 8} width={width} height={16} rx={2} />
      <text x={mx} y={my}>{label}</text>
    </g>
  );
}

export default function RoomPlannerDemo() {
  const reduced = usePrefersReducedMotion();
  const uid = useId().replace(/:/g, "");
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const drag = useRef(null);
  const tRef = useRef(0);
  const [size, setSize] = useState({ w: 560, h: 330 });
  const [positions, setPositions] = useState(START);
  const [selected, setSelected] = useState("desk");
  const [mode, setMode] = useState("edit");
  const [t, setT] = useState(0); // 0 = plan, 1 = 3D preview

  // Draw in screen pixels: the viewBox follows the stage, so text and lines keep their size.
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ w: width, h: height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Tilt the camera between the plan and the preview.
  useEffect(() => {
    const target = mode === "preview" ? 1 : 0;
    const from = tRef.current;
    if (reduced || from === target) {
      tRef.current = target;
      setT(target);
      return undefined;
    }
    const start = performance.now();
    const duration = TWEEN_MS * Math.abs(target - from);
    let frame = requestAnimationFrame(function step(now) {
      const k = Math.min(1, (now - start) / duration);
      tRef.current = from + (target - from) * easeInOut(k);
      setT(tRef.current);
      if (k < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [mode, reduced]);

  const cam = useMemo(() => makeCamera(t, size), [t, size]);
  const items = useMemo(() => paintOrder(sceneItems(positions), cam), [positions, cam]);
  const issues = useMemo(() => checkLayout(positions, selected), [positions, selected]);
  const flagged = new Set(issues.flatMap((issue) => issue.ids));
  const interactive = mode === "edit" && t === 0;
  const moved = PIECES.some((p) => positions[p.id].x !== p.x || positions[p.id].z !== p.z);
  const piece = PIECES.find((p) => p.id === selected);
  const P = cam.project;
  const floor = (corners) => pts(corners.map(([x, z]) => P(x, 0, z)));
  const rectOf = (f) => floor([[f.x0, f.z0], [f.x1, f.z0], [f.x1, f.z1], [f.x0, f.z1]]);

  const place = (target, x, z) => setPositions((all) => ({
    ...all,
    [target.id]: { x: clamp(x, 0, W - target.w), z: clamp(z, 0, D - target.d) },
  }));

  const nudge = (target, dx, dz) => setPositions((all) => {
    const pos = all[target.id];
    return { ...all, [target.id]: { x: clamp(pos.x + dx, 0, W - target.w), z: clamp(pos.z + dz, 0, D - target.d) } };
  });

  const pointerFloor = (event) => {
    const rect = svgRef.current.getBoundingClientRect();
    return cam.toFloor(event.clientX - rect.left, event.clientY - rect.top);
  };

  const onPointerDown = (event, target) => {
    if (!interactive || event.button > 0) return;
    const at = pointerFloor(event);
    const pos = positions[target.id];
    drag.current = { id: target.id, dx: at.x - pos.x, dz: at.z - pos.z };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setSelected(target.id);
  };

  // Alt moves freely, as in the app.
  const onPointerMove = (event, target) => {
    if (drag.current?.id !== target.id) return;
    const at = pointerFloor(event);
    const free = event.altKey;
    place(target, snap(at.x - drag.current.dx, target.w, W, free), snap(at.z - drag.current.dz, target.d, D, free));
  };

  const endDrag = () => { drag.current = null; };

  const onKeyDown = (event, target) => {
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!dir) return;
    event.preventDefault();
    const step = event.shiftKey ? 1 : GRID;
    setSelected(target.id);
    nudge(target, dir[0] * step, dir[1] * step);
  };

  const reset = () => setPositions(START);

  // Selected piece: dimension lines from its edges to each wall.
  const dims = [];
  if (piece) {
    const f = footprint(piece, positions[piece.id]);
    const [cx, cz] = [(f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2];
    [
      [0, cz, f.x0, cz, f.x0],
      [f.x1, cz, W, cz, W - f.x1],
      [cx, 0, cx, f.z0, f.z0],
      [cx, f.z1, cx, D, D - f.z1],
    ].forEach(([ax, az, bx, bz, length]) => {
      if (length >= 1) dims.push({ a: P(ax, 0, az), b: P(bx, 0, bz), label: `${Math.round(length)} cm` });
    });
  }

  const outside = T + 16 / cam.s; // overall dimensions sit 16 px outside the walls
  const swing = Array.from({ length: 13 }, (_, k) => {
    const a = (k / 12) * 90 * DEG;
    return [DOOR.x + DOOR.width * Math.sin(a), D - DOOR.width * Math.cos(a)];
  });
  const sunFrom = P((WINDOW.x0 + WINDOW.x1) / 2, 0, 0);
  const sunTo = P((WINDOW.x0 + WINDOW.x1) / 2 - 50, 0, 190);

  let title = "Bedroom Study";
  let meta = "Select a piece to measure it";
  let status = issues.length
    ? `${issues[0].text}${issues.length > 1 ? ` · ${issues.length - 1} more` : ""}`
    : "Layout check: no issues";
  if (mode === "preview") {
    meta = `${W} × ${D} cm · ${((W * D) / 10000).toFixed(1)} m² · ${PIECES.length} pieces`;
    status = "Design with warmth.";
  } else if (piece) {
    const pos = positions[piece.id];
    title = piece.name;
    meta = `${piece.w} × ${piece.d} cm · X ${Math.round(pos.x + piece.w / 2)} · Z ${Math.round(pos.z + piece.d / 2)}`;
  }

  return (
    <div className={`mock demo demo--room${mode === "preview" ? " is-preview" : ""}`}>
      <div className="rp__toolbar">
        <div className="rp__seg" role="group" aria-label="View mode">
          {[["edit", "Edit"], ["preview", "Preview"]].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className="demo__btn"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
            >
              {label}
            </button>
          ))}
        </div>
        {mode === "edit" && (
          <span className={`mock__pill ${issues.length ? "mock__pill--accent" : "mock__pill--sage"}`} aria-hidden="true">
            {issues.length ? `${issues.length} issue${issues.length > 1 ? "s" : ""}` : "All clear"}
          </span>
        )}
      </div>

      <div className="rp__stage" ref={stageRef}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${size.w} ${size.h}`}
          role="group"
          aria-label={
            mode === "edit"
              ? "Floor plan of a 420 by 360 cm room. Select a piece, then drag it or move it with the arrow keys (Shift for 1 cm)."
              : "3D preview of the room"
          }
          onPointerDown={(event) => {
            if (interactive && !event.target.closest(".rp-hit")) setSelected(null);
          }}
        >
          <defs>
            <linearGradient id={`${uid}-sun`} gradientUnits="userSpaceOnUse"
              x1={sunFrom[0]} y1={sunFrom[1]} x2={sunTo[0]} y2={sunTo[1]}>
              <stop offset="0" className="rp-sun-stop" />
              <stop offset="1" className="rp-sun-stop rp-sun-stop--end" />
            </linearGradient>
            <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <g aria-hidden="true">
            <polygon className="rp-floor" points={rectOf({ x0: 0, z0: 0, x1: W, z1: D })} />

            <g className="rp-grid" style={{ opacity: 1 - t }}>
              {[50, 100, 150, 200, 250, 300, 350, 400].map((x) => (
                <polyline key={`x${x}`} points={floor([[x, 0], [x, D]])} />
              ))}
              {[50, 100, 150, 200, 250, 300, 350].map((z) => (
                <polyline key={`z${z}`} points={floor([[0, z], [W, z]])} />
              ))}
            </g>

            {t > 0 && (
              <g style={{ opacity: t }}>
                <g className="rp-planks">
                  {Array.from({ length: 17 }, (_, k) => (k + 1) * 20).map((z) => (
                    <polyline key={z} points={floor([[0, z], [W, z]])} />
                  ))}
                </g>
                <polygon
                  fill={`url(#${uid}-sun)`}
                  points={floor([[WINDOW.x0, 0], [WINDOW.x1, 0], [WINDOW.x1 - 50, 190], [WINDOW.x0 - 50, 190]])}
                />
                <g className="rp-shadow" filter={`url(#${uid}-soft)`}>
                  {PIECES.map((p) => {
                    const f = footprint(p, positions[p.id]);
                    const [dx, dz] = [-0.06 * p.h, 0.08 * p.h];
                    return (
                      <polygon key={p.id} points={rectOf({ x0: f.x0 + dx, z0: f.z0 + dz, x1: f.x1 + dx, z1: f.z1 + dz })} />
                    );
                  })}
                </g>
              </g>
            )}

            <g className="rp-door" style={{ opacity: 1 - t }}>
              <polyline className="rp-door__arc" points={floor(swing)} />
              <polyline className="rp-door__leaf" points={floor([[DOOR.x, D], [DOOR.x, D - DOOR.width]])} />
            </g>

            {items.map((item, index) => {
              const key = `${item.piece ?? "wall"}-${index}`;
              if (item.ball) {
                const [u, v] = P(item.x, item.y, item.z);
                return (
                  <circle key={key} className={`rp-face rp-face--top rp-m--${item.mat}`} cx={u} cy={v} r={item.r * cam.s} />
                );
              }
              return faces(item, cam).map(([side, corners]) => (
                <polygon key={`${key}-${side}`} className={`rp-face rp-face--${side} rp-m--${item.mat}`} points={pts(corners)} />
              ));
            })}

            {t < 1 && (
              <g style={{ opacity: 1 - t }}>
                <g className="rp-window">
                  <polygon points={pts([[WINDOW.x0, -T], [WINDOW.x1, -T], [WINDOW.x1, 0], [WINDOW.x0, 0]].map(([x, z]) => P(x, H, z)))} />
                  <polyline points={pts([P(WINDOW.x0, H, -6.5), P(WINDOW.x1, H, -6.5)])} />
                  <polyline points={pts([P(WINDOW.x0, H, -3.5), P(WINDOW.x1, H, -3.5)])} />
                </g>
                {PIECES.filter((p) => p.id === selected || flagged.has(p.id)).map((p) => (
                  <polygon
                    key={p.id}
                    className={`rp-outline${p.id === selected ? " rp-outline--selected" : ""}${flagged.has(p.id) ? " rp-outline--warn" : ""}`}
                    points={rectOf(footprint(p, positions[p.id]))}
                  />
                ))}
                <Dim className="rp-dim--room" a={P(0, 0, -outside)} b={P(W, 0, -outside)} label={`${W} cm`} />
                <Dim className="rp-dim--room" a={P(-outside, 0, 0)} b={P(-outside, 0, D)} label={`${D} cm`} />
                {dims.map((dim) => <Dim key={`${dim.a}-${dim.b}`} {...dim} />)}
              </g>
            )}
          </g>

          {interactive && PIECES.map((p) => {
            const f = footprint(p, positions[p.id]);
            const [x0, y0] = P(f.x0, 0, f.z0);
            const [x1, y1] = P(f.x1, 0, f.z1);
            // Small pieces shrink below a fingertip on phones; grow the target, not the drawing
            const padX = Math.max(0, (MIN_HIT - (x1 - x0)) / 2);
            const padY = Math.max(0, (MIN_HIT - (y1 - y0)) / 2);
            return (
              <rect
                key={p.id}
                className="rp-hit"
                x={x0 - padX}
                y={y0 - padY}
                width={x1 - x0 + padX * 2}
                height={y1 - y0 + padY * 2}
                role="button"
                tabIndex={0}
                aria-label={`${p.name}, ${p.w} by ${p.d} cm`}
                aria-pressed={selected === p.id}
                onFocus={() => setSelected(p.id)}
                onPointerDown={(event) => onPointerDown(event, p)}
                onPointerMove={(event) => onPointerMove(event, p)}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onKeyDown={(event) => onKeyDown(event, p)}
              />
            );
          })}
        </svg>
      </div>

      <div className="rp__footer">
        <div className="rp__readout">
          <p className="rp__title">
            {title} <span className="rp__meta">{meta}</span>
          </p>
          <p
            className={`rp__status${mode === "edit" && issues.length ? " has-issue" : ""}`}
            role="status"
            aria-live="polite"
          >
            {status}
          </p>
        </div>
        {mode === "edit" && (
          <button type="button" className="demo__btn" onClick={reset} disabled={!moved}>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
