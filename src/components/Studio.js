import { studio } from "../data/content";
import Reveal from "./Reveal";
import "./Studio.css";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;

// A space held in the album for a piece that's still being made or photographed: photo
// corners, a pencilled note of what goes here. It's replaced as soon as `images` has a photo.
function AwaitingSlot({ practice }) {
  return (
    <div className="studio-slot" aria-hidden="true">
      <span className="studio-slot__corner studio-slot__corner--tl" />
      <span className="studio-slot__corner studio-slot__corner--tr" />
      <span className="studio-slot__corner studio-slot__corner--bl" />
      <span className="studio-slot__corner studio-slot__corner--br" />
      <p className="studio-slot__note">{practice.awaiting}</p>
      <p className="studio-slot__soon">coming soon</p>
    </div>
  );
}

function Practice({ practice, index }) {
  const [first, ...more] = practice.images;
  return (
    <Reveal as="li" className={`studio__item studio__item--${practice.id}`} delay={(index % 2) * 120}>
      <figure>
        <div className={`studio__frame${first ? "" : " is-awaiting"}`}>
          {first ? (
            <>
              <span className="tape tape--top" aria-hidden="true" />
              <img src={asset(first.src)} alt={first.alt ?? ""} loading="lazy" />
            </>
          ) : (
            <AwaitingSlot practice={practice} />
          )}
        </div>
        {more.length > 0 && (
          <ul className="studio__thumbs">
            {more.map((image) => (
              <li key={image.src}>
                <img src={asset(image.src)} alt={image.alt ?? ""} loading="lazy" />
              </li>
            ))}
          </ul>
        )}
        <figcaption className="studio__caption">
          <h3 className="studio__name">
            <span lang="zh-Hans" className="studio__zh">{practice.zh}</span> {practice.en}
          </h3>
          {first?.caption && <p>{first.caption}</p>}
          {!first && <p className="sr-only">Coming soon: {practice.awaiting}</p>}
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function Studio() {
  return (
    <section id="studio" className="section studio paper-dots" aria-labelledby="studio-title">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__rule">
            <span className="eyebrow">03</span>
            <span className="eyebrow" lang="zh-Hans">手账 · 绘画 · 摄影 · 书法</span>
          </div>
          <h2 id="studio-title">Made by hand</h2>
          <p className="section-head__lede">{studio.intro}</p>
        </Reveal>

        <ul className="studio__grid">
          {studio.practices.map((practice, index) => (
            <Practice key={practice.id} practice={practice} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
