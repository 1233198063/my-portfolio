import { experience, manifesto, profile } from "../data/content";
import HeroSketch from "./HeroSketch";
import "./Hero.css";

const current = experience[0];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        {/* Masthead, as on a magazine cover */}
        <div className="hero__masthead eyebrow">
          <span>Portfolio — {new Date().getFullYear()}</span>
          <span className="hero__masthead-mid">{profile.role} · {profile.discipline}</span>
          <span>{profile.location}</span>
        </div>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">Interfaces that make</span>{" "}
          <span className="hero__line hero__line--indent">
            <span className="hero__soft">complicated work</span> feel{" "}
            {/* A highlighter stroke runs under the word once, on load */}
            <em className="hero__calm">calm.</em>
          </span>
        </h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__lede">{manifesto.lede}</p>

            <div className="hero__actions">
              <a className="button button--solid" href="#work">
                Selected work <span className="button__arrow" aria-hidden="true">→</span>
              </a>
              <a className="button" href={`mailto:${profile.email}`}>
                Say hello
              </a>
            </div>

            <dl className="hero__facts">
              <div>
                <dt className="eyebrow">Now</dt>
                <dd>{current.role}, {current.company}</dd>
              </div>
              <div>
                <dt className="eyebrow">Elsewhere</dt>
                <dd>
                  <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  {" · "}
                  <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </dd>
              </div>
            </dl>
          </div>

          <HeroSketch />
        </div>

        <div className="hero__principles">
          <h2 className="eyebrow">How I work</h2>
          <ol>
            {manifesto.principles.map((item, i) => (
              <li key={item.title}>
                <span className="hero__principle-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="hero__principle-title">{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
