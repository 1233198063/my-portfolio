import { experience, manifesto, profile } from "../data/content";
import StickerBag from "./StickerBag";
import "./Hero.css";

const current = experience[0];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            {/* Four lines, one emphasis: the brand plum on what I make */}
            <h1 id="hero-title" className="hero__title">
              Hi, I&rsquo;m {profile.preferredName}.<br />
              I design and build<br />
              <span className="hero__accent">interactive<br />experiences.</span>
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

      </div>
    </section>
  );
}
