import { useMemo, useRef, useState } from "react";
import "./Architecture.css";

// An architecture diagram you can step through: stages run left to right (top to bottom on
// small screens), every step is a button, and the line fills up to the selected step so the
// flow reads as a path rather than a set of boxes. Arrow keys move between steps.
export default function Architecture({ data, figure }) {
  const steps = useMemo(
    () => data.stages.flatMap((stage, s) => stage.nodes.map((node) => ({ ...node, stage: s }))),
    [data]
  );
  const [selected, setSelected] = useState(0);
  const buttons = useRef([]);
  const current = steps[selected];

  const onKeyDown = (event) => {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    const next = (selected + delta + steps.length) % steps.length;
    setSelected(next);
    buttons.current[next]?.focus();
  };

  let index = -1;
  return (
    <figure className="arch">
      <div className="arch__board paper-dots">
        <ol className="arch__stages" aria-label="Architecture steps" onKeyDown={onKeyDown}>
          {data.stages.map((stage, s) => (
            <li
              key={`${stage.label}-${s}`}
              className={`arch__stage${s < current.stage ? " is-passed" : ""}${s === current.stage ? " is-current" : ""}`}
            >
              <span className="arch__stage-label">{stage.label}</span>
              {stage.nodes.map((node) => {
                index += 1;
                const i = index;
                return (
                  <button
                    key={node.title}
                    ref={(el) => { buttons.current[i] = el; }}
                    type="button"
                    className={`arch__node${i === selected ? " is-active" : ""}`}
                    aria-pressed={i === selected}
                    tabIndex={i === selected ? 0 : -1}
                    onClick={() => setSelected(i)}
                  >
                    <span className="arch__node-num">{String(i + 1).padStart(2, "0")}</span>
                    {node.title}
                  </button>
                );
              })}
            </li>
          ))}
        </ol>

        <div className="arch__detail" aria-live="polite">
          <p className="arch__detail-step eyebrow">
            Step {selected + 1} of {steps.length} · {data.stages[current.stage].label}
          </p>
          {/* Keyed so the text settles in on each change */}
          <p key={selected} className="arch__detail-text">{current.detail}</p>
        </div>
      </div>
      <figcaption className="caption">
        <b>Fig. {figure}</b>
        <span>{data.caption}</span>
      </figcaption>
    </figure>
  );
}
