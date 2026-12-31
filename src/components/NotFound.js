import Sticker from "./Sticker";
import "./NotFound.css";

// A case-study address that doesn't exist: the sticker that was here has come unstuck.
// (Unknown paths, outside the hash routes, get public/404.html, which says the same.)
export default function NotFound() {
  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <div className="not-found__stage" aria-hidden="true">
          <span className="not-found__outline" />
          <Sticker id="star" tilt={-158} className="not-found__sticker" />
        </div>
        <p className="eyebrow">p. 404</p>
        <h1 id="not-found-title" className="not-found__title">This sticker fell off.</h1>
        <p className="not-found__lede">There&rsquo;s nothing at this address. Every case study is in the work section.</p>
        <a className="button button--solid" href="#work">
          Back to the work <span className="button__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
