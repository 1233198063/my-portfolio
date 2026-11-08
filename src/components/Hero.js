import { useRef } from "react";
import { profile } from "../data/content";
import usePointerParallax from "../hooks/usePointerParallax";
import useLetterLight from "../hooks/useLetterLight";
import HeroAperture from "./HeroAperture";
import "./Hero.css";

const HEADLINE = "Interfaces that make complicated work feel calm.";

// Each word comes into focus on its own delay (--i) for a staggered headline entrance. Its
// letters are separate spans so they can catch the pointer's light (useLetterLight); the
// heading's accessible text is the plain sentence, read once.
const Word = ({ i, className = "", children }) => (
  <span className={`hero__word ${className}`.trim()} style={{ "--i": i }} aria-hidden="true">
    {[...children].map((char, k) =>
      char === " " ? " " : <span key={k} className="hero__letter">{char}</span>
    )}
  </span>
);

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  usePointerParallax(heroRef);
  useLetterLight(titleRef);

  return (
    <section ref={heroRef} id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <b>{profile.name}</b> — {profile.role}
          </p>

          {/* "complicated work" recedes; "calm." is the one word the light falls on */}
          <h1 id="hero-title" ref={titleRef} className="hero__title">
            <span className="sr-only">{HEADLINE}</span>
            <Word i={0}>Interfaces</Word>{" "}
            <Word i={1}>that</Word>{" "}
            <Word i={2}>make</Word>{" "}
            <Word i={3} className="hero__em">
              complicated work
            </Word>{" "}
            <Word i={4}>feel</Word>{" "}
            <Word i={5} className="hero__lit">
              calm.
            </Word>
          </h1>

          <p className="hero__lede">
            I design and build AI-assisted products in code, where typography,
            motion and system state are worked out in the prototype, not lost in
            handoff.
          </p>

          <div className="hero__actions">
            <a className="button button--solid" href="#work">
              See selected work <span className="button__arrow" aria-hidden="true">→</span>
            </a>
            <a className="button" href={`mailto:${profile.email}`}>
              Say hello
            </a>
          </div>
        </div>

        <HeroAperture />
      </div>

      <div className="container">
        <dl className="hero__facts">
          <div>
            <dt className="eyebrow">Focus</dt>
            <dd>{profile.focus}</dd>
          </div>
          <div>
            <dt className="eyebrow">Stack</dt>
            <dd>{profile.stack}</dd>
          </div>
          <div>
            <dt className="eyebrow">Elsewhere</dt>
            <dd>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              {" · "}
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
