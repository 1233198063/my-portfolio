import { experience, manifesto, profile } from "../data/content";
import StickerBag from "./StickerBag";
import "./Hero.css";

const current = experience[0];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        {/* Across the top, like a notebook's running head: who (the header drops the role on
            narrow screens, so it's said here too) and what's on the desk */}
        <div className="hero__meta">
          <p className="eyebrow">{profile.role} · {profile.location}</p>
          <p className="eyebrow hero__now">
            Folio {new Date().getFullYear()} · Now {profile.now}
          </p>
        </div>
        <div className="hero__grid">
          <div className="hero__copy">
            {/* Three lines; the plum marks the two halves of the role */}
            <h1 id="hero-title" className="hero__title">
              Hi, I&rsquo;m {profile.preferredName}.<br />
              A <span className="hero__accent">designer</span> at heart,<br />
              an <span className="hero__accent">engineer</span> by craft.
            </h1>

            <p className="hero__lede">{manifesto.lede}</p>

            <div className="hero__actions">
              <a className="button button--solid" href="#work">
                View my work <span className="button__arrow button__arrow--down" aria-hidden="true">↘</span>
              </a>
              <a className="button" href={`${process.env.PUBLIC_URL}/${profile.resume}`} target="_blank" rel="noopener noreferrer">
                Resume <span className="button__arrow button__arrow--out" aria-hidden="true">↗</span>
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

          <StickerBag />
        </div>

        {/* The hero fills the first screen on desktop; this says there's more below */}
        <a className="hero__next eyebrow" href="#work">p. 01 Selected work <span aria-hidden="true">↓</span></a>

      </div>
    </section>
  );
}
