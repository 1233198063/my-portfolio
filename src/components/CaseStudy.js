import { featuredProjects } from "../data/content";
import { caseHref } from "../hooks/useHashRoute";
import useActiveSection from "../hooks/useActiveSection";
import Architecture from "./Architecture";
import ProjectCover from "./ProjectCover";
import ProjectVisual from "./ProjectVisuals";
import Reveal from "./Reveal";
import Stats from "./Stats";
import "./CaseStudy.css";

const CHAPTERS = [
  { id: "problem", label: "Problem" },
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
  { id: "impact", label: "Impact" },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

// In-page links scroll without touching the hash: the hash is the route here.
const jumpTo = (id) => (event) => {
  event.preventDefault();
  const target = document.getElementById(id);
  target?.scrollIntoView?.({ block: "start" });
  target?.focus({ preventScroll: true });
};

function Chapter({ index, id, title, lead, children }) {
  return (
    <section id={id} className="chapter" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <Reveal className="chapter__head">
        <span className="chapter__num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <h2 id={`${id}-title`} className="chapter__title">{title}</h2>
      </Reveal>
      <Reveal as="p" className="chapter__lead">{lead}</Reveal>
      {children}
    </section>
  );
}

function ExternalLinks({ project }) {
  const links = [
    project.href && { href: project.href, label: project.linkLabel },
    project.sourceHref && { href: project.sourceHref, label: "View code on GitHub" },
  ].filter(Boolean);
  if (links.length === 0) return null;
  return (
    <div className="case-links">
      {links.map((link) => (
        <a key={link.href} className="link-arrow" href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label} <span className="button__arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export default function CaseStudy({ project }) {
  const index = featuredProjects.indexOf(project);
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const active = useActiveSection(CHAPTER_IDS, project.id);
  const number = String(index + 1).padStart(2, "0");
  // With a real screenshot as the cover, the live demo moves into Engineering, so it appears once.
  const hasScreenshot = Boolean(project.cover?.src);
  const { problem, design, engineering, impact } = project;

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="container case-hero">
        <a className="case-back" href="#work">
          <span className="button__arrow" aria-hidden="true">←</span> All work
        </a>
        <div className="section-head__rule">
          <span className="eyebrow">Case study {number}</span>
          <span className="eyebrow">{project.org}</span>
        </div>
        <div className="case-hero__grid">
          <h1 id="case-title" className="case-hero__title">{project.title}</h1>
          <div className="case-hero__intro">
            <p className="case-hero__tagline">{project.tagline}</p>
            <p className="case-hero__summary">{project.summary}</p>
          </div>
        </div>
        <dl className="case-facts">
          <div>
            <dt className="eyebrow">Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="eyebrow">Timeline</dt>
            <dd>{project.period}</dd>
          </div>
          <div>
            <dt className="eyebrow">Built with</dt>
            <dd>{project.stack}</dd>
          </div>
        </dl>
      </header>

      <figure className="container case-cover">
        <div className={`plate plate--${project.id} case-cover__plate`}>
          <span className="tape tape--tl" aria-hidden="true" />
          <span className="tape tape--tr" aria-hidden="true" />
          <div className="plate__inner">
            <ProjectCover project={project} live />
          </div>
        </div>
        <figcaption className="caption">
          <b>Fig. 01</b>
          <span>
            {hasScreenshot
              ? project.cover.caption ?? project.title
              : "A working miniature of the product, drawn in code with sample data. Try it."}
          </span>
        </figcaption>
      </figure>

      <div className="container case-body">
        <nav className="case-toc" aria-label="Case study sections">
          <ol>
            {CHAPTERS.map((chapter, i) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  onClick={jumpTo(chapter.id)}
                  aria-current={active === chapter.id ? "location" : undefined}
                >
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span> {chapter.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="case-chapters">
          <Chapter index={0} id="problem" title="Problem" lead={problem.lead}>
            <ul className="problem-points">
              {problem.points.map((point) => (
                <Reveal as="li" key={point}>{point}</Reveal>
              ))}
            </ul>
          </Chapter>

          <Chapter index={1} id="design" title="Design" lead={design.lead}>
            <ol className="design-points">
              {design.points.map((point, i) => (
                <Reveal as="li" key={point.title} delay={i * 80}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </Reveal>
              ))}
            </ol>
          </Chapter>

          <Chapter index={2} id="engineering" title="Engineering" lead={engineering.lead}>
            <Reveal>
              <Architecture data={engineering.architecture} figure="02" />
            </Reveal>

            {hasScreenshot && (
              <figure className="case-demo">
                <div className={`plate plate--${project.id}`}>
                  <div className="plate__inner">
                    <ProjectVisual name={project.visual} />
                  </div>
                </div>
                <figcaption className="caption">
                  <b>Fig. 03</b>
                  <span>A working miniature, drawn in code with sample data. Try it.</span>
                </figcaption>
              </figure>
            )}

            <h3 className="decisions__title">Key decisions</h3>
            <ol className="decisions">
              {engineering.decisions.map((item, i) => (
                <Reveal as="li" key={item.title} className="decision">
                  <span className="decision__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="decision__title">{item.title}</h4>
                  <p className="decision__context">{item.context}</p>
                  <p className="decision__result">
                    <span className="eyebrow">Result</span> {item.result}
                  </p>
                </Reveal>
              ))}
            </ol>
          </Chapter>

          <Chapter index={3} id="impact" title="Impact" lead={impact.stats.length ? "What changed, in numbers." : "What shipped."}>
            <Stats items={impact.stats} className="stats--impact" />
            <ul className="impact-outcomes">
              {impact.outcomes.map((item) => (
                <Reveal as="li" key={item}>{item}</Reveal>
              ))}
            </ul>
            <ExternalLinks project={project} />
          </Chapter>
        </div>
      </div>

      <nav className="container case-next" aria-label="Next case study">
        <a href={caseHref(next.id)}>
          <span className="eyebrow">Next case study</span>
          <span className="case-next__title">
            {next.title} <span className="button__arrow" aria-hidden="true">→</span>
          </span>
        </a>
      </nav>
    </article>
  );
}
