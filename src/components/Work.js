import { featuredProjects } from "../data/content";
import { caseHref } from "../hooks/useHashRoute";
import Reveal from "./Reveal";
import ProjectCover from "./ProjectCover";
import Stats from "./Stats";
import "./Work.css";

// Asymmetric spread: a wide plate with text beside it, a 6/5 pair with the narrow one
// dropped, then wide again with the sides swapped.
const LAYOUT = ["wide", "major", "minor", "wide work-card--flip"];

function WorkCard({ project, index }) {
  const number = String(index + 1).padStart(2, "0");
  const layout = LAYOUT[index % LAYOUT.length];
  return (
    <Reveal as="article" className={`work-card work-card--${layout}`} aria-labelledby={`${project.id}-title`}>
      <div className={`work-card__plate plate plate--${project.id}`}>
        <span className="tape tape--top" aria-hidden="true" />
        <div className="plate__inner">
          <ProjectCover project={project} />
        </div>
      </div>

      <div className="work-card__text">
        <p className="work-card__meta eyebrow">
          <span>Case {number}</span>
          <span>{project.org}</span>
          <span>{project.period.split(" – ")[0].replace(/^\w+\.\s/, "")}</span>
        </p>
        <div className="work-card__head">
          <h3 id={`${project.id}-title`} className="work-card__title">
            {/* The link covers the whole card (see .work-card__link::after) */}
            <a className="work-card__link" href={caseHref(project.id)}>{project.title}</a>
          </h3>
          <p className="work-card__tagline">{project.tagline}</p>
        </div>
        <div className="work-card__body">
          <p className="work-card__summary">{project.summary}</p>
          <Stats items={project.stats} className="stats--compact" />
          <span className="work-card__cta" aria-hidden="true">
            Read the case study <span className="button__arrow">→</span>
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__rule">
            <span className="eyebrow">01</span>
            <span className="eyebrow">Selected work</span>
            <span className="eyebrow">Case studies 01–{String(featuredProjects.length).padStart(2, "0")}</span>
          </div>
          <h2 id="work-title">Products I&rsquo;ve <em>designed</em> and built</h2>
          <p className="section-head__lede">
            Each one is told the same way: the problem, the design, the engineering behind it, and what changed.
          </p>
        </Reveal>

        <div className="work__grid">
          {featuredProjects.map((project, index) => (
            <WorkCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
