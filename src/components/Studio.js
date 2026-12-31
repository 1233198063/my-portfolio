import { studio } from "../data/content";
import Reveal from "./Reveal";
import Sticker from "./Sticker";
import "./Studio.css";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;

function Practice({ practice, index }) {
  const [first, ...more] = practice.images;
  return (
    <Reveal as="li" className={`studio__item studio__item--${practice.id}`} delay={(index % 2) * 120}>
      <figure>
        <div className="studio__frame">
          <span className="tape tape--top" aria-hidden="true" />
          <img src={asset(first.src)} alt={first.alt ?? ""} loading="lazy" />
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
          {first.caption && <p>{first.caption}</p>}
        </figcaption>
      </figure>
    </Reveal>
  );
}

// A practice that isn't photographed yet gets one line, not an empty plate: what's coming, in pencil
function Upcoming({ practices }) {
  return (
    <Reveal className="studio__upcoming">
      <p className="eyebrow">Being photographed</p>
      <ul className="studio__upcoming-list">
        {practices.map((practice) => (
          <li key={practice.id}>
            <h3 className="studio__name">
              <span lang="zh-Hans" className="studio__zh">{practice.zh}</span> {practice.en}
            </h3>
            <p className="studio__awaiting">{practice.awaiting}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Studio() {
  const shown = studio.practices.filter((practice) => practice.images.length > 0);
  const upcoming = studio.practices.filter((practice) => practice.images.length === 0);
  return (
    <section
      id="studio"
      className={`section studio paper-dots${shown.length ? "" : " studio--preview"}`}
      aria-labelledby="studio-title"
    >
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__rule">
            <span className="eyebrow section-head__folio"><Sticker id="journal" tilt={-6} /> p. 03</span>
            <span className="eyebrow" lang="zh-Hans">手账 · 绘画 · 摄影 · 书法</span>
          </div>
          <h2 id="studio-title">Made by hand</h2>
          <p className="section-head__lede">{studio.intro}</p>
        </Reveal>

        {shown.length > 0 && (
          <ul className="studio__grid">
            {shown.map((practice, index) => (
              <Practice key={practice.id} practice={practice} index={index} />
            ))}
          </ul>
        )}
        {upcoming.length > 0 && <Upcoming practices={upcoming} />}
      </div>
    </section>
  );
}
