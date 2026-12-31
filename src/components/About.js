import { about, education, publication } from "../data/content";
import Reveal from "./Reveal";
import Sticker from "./Sticker";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__rule">
            <span className="eyebrow section-head__folio"><Sticker id="research" tilt={8} /> p. 04</span>
            <span className="eyebrow">About</span>
          </div>
        </Reveal>

        <div className="about">
          <Reveal className="about__lead">
            <h2 id="about-title" className="about__statement">{about.intro}</h2>
          </Reveal>

          <div className="about__side">
            <div className="about__block">
              <h3 className="eyebrow">Education</h3>
              <p className="about__title">{education.school}</p>
              <p>{education.degree}</p>
              <p className="about__meta">
                {education.gpa} · {education.graduated} · {education.location}
              </p>
            </div>

            <div className="about__block">
              <h3 className="eyebrow">Publication</h3>
              <p className="about__title about__title--paper">&ldquo;{publication.title}&rdquo;</p>
              <p>{publication.authors}</p>
              <p className="about__meta">{publication.venue}</p>
              <a
                className="link-arrow about__doi"
                href={`https://doi.org/${publication.doi}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                DOI {publication.doi} <span className="button__arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="about__block">
              <h3 className="eyebrow">Toolkit</h3>
              <dl className="skills">
                {about.skills.map((group) => (
                  <div key={group.label} className="skills__group">
                    <dt>{group.label}</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
