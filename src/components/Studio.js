import { studio } from "../data/content";
import Reveal from "./Reveal";
import "./Studio.css";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;

// Until a practice has photos, its name is set as a typographic plate, each with one small
// detail of the craft: a dot grid, paint swatches, a viewfinder, a seal.
function TypePlate({ practice }) {
  return (
    <div className={`studio-plate studio-plate--${practice.id}`} aria-hidden="true">
      {practice.id === "painting" && (
        <span className="studio-plate__swatches">
          <i /><i /><i /><i />
        </span>
      )}
      {practice.id === "photography" && <span className="studio-plate__finder" />}
      <span className="studio-plate__zh">{practice.zh}</span>
      {practice.id === "calligraphy" && <span className="studio-plate__seal">印</span>}
    </div>
  );
}

function Practice({ practice, index }) {
  const [first, ...more] = practice.images;
  return (
    <Reveal as="li" className={`studio__item studio__item--${practice.id}`} delay={(index % 2) * 120}>
      <figure>
        <div className="studio__frame">
          <span className="tape tape--top" aria-hidden="true" />
          {first ? (
            <img src={asset(first.src)} alt={first.alt ?? ""} loading="lazy" />
          ) : (
            <TypePlate practice={practice} />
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
          <p>{first?.caption ?? practice.note}</p>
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
            <span className="eyebrow">Studio</span>
            <span className="eyebrow" lang="zh-Hans">手账 · 绘画 · 摄影 · 书法</span>
          </div>
          <h2 id="studio-title">Off the <em>screen</em></h2>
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
