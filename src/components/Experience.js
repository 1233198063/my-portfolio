import { useState } from "react";
import { experience } from "../data/content";
import Reveal from "./Reveal";
import Sticker from "./Sticker";
import "./Experience.css";

// "Nov. 2025 – Jan. 2026" -> "2025–26"; "Feb. 2026 – Present" -> "2026". The full dates follow
// in small type, so this is only the rhythm of the column (hidden from assistive tech).
const yearsOf = (period) => {
  const [from, to] = period.match(/\d{4}/g) ?? [];
  return to && to !== from ? `${from}–${to.slice(2)}` : from;
};

// Each role shows its summary and first bullet and folds the rest, so the page reads as a
// timeline first. Every role starts folded; the case studies carry the detail.
function Job({ job, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  // A role with a summary needs no lead bullet; one without shows its first achievement.
  const visible = job.summary ? 0 : 1;
  const lead = job.achievements.slice(0, visible);
  const rest = job.achievements.slice(visible);
  const moreId = `${job.company.replace(/\W+/g, "-").toLowerCase()}-more`;

  return (
    <li className="job">
      <div className="job__meta">
        <p className="job__year" aria-hidden="true">{yearsOf(job.period)}</p>
        <p className="job__period">{job.period}</p>
        <p className="job__location">{job.location}</p>
      </div>
      <div className="job__body">
        <h3 className="job__company">{job.company}</h3>
        <p className="job__role">{job.role}</p>
        {job.summary && <p className="job__summary">{job.summary}</p>}

        {lead.length > 0 && (
          <ul className="job__achievements">
            {lead.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {rest.length > 0 && (
          <>
            {/* grid 0fr→1fr animates height without measuring; inert-like via visibility */}
            <div id={moreId} className={`job__more${open ? " is-open" : ""}`}>
              <ul className="job__achievements job__achievements--more">
                {rest.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="job__toggle"
              aria-expanded={open}
              aria-controls={moreId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="job__toggle-icon" aria-hidden="true" />
              {open ? "Show less" : `${rest.length} more highlights`}
            </button>
          </>
        )}

        <p className="job__stack">{job.stack}</p>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__rule">
            <span className="eyebrow section-head__folio"><Sticker id="star" tilt={10} /> p. 02</span>
            <span className="eyebrow">Experience</span>
            <span className="eyebrow">2025 — now</span>
          </div>
          <h2 id="experience-title">Where I&rsquo;ve worked</h2>
        </Reveal>

        <ol className="experience__list">
          {experience.map((job) => (
            <Job key={job.company} job={job} defaultOpen={false} />
          ))}
        </ol>
      </div>
    </section>
  );
}
