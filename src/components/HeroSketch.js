// The hero's visual: a CRM screen drawn in code, marked up the way I annotate a design
// review in my journal. Everything is laid out in container-query units (cqw) of the
// figure, so the hand-drawn notes stay on their targets at any width.
// Names and numbers are sample data.
const BARS = [38, 52, 44, 66, 58, 74, 62, 86];

export default function HeroSketch() {
  return (
    <figure className="sketch">
      <div className="sketch__canvas">
        <div className="sketch__window" aria-hidden="true">
          <span className="tape tape--tl" />
          <div className="sketch__bar"><i /><i /><i /></div>

          <div className="sketch__side">
            <span className="sketch__seal" />
            <i /><i className="is-on" /><i /><i />
          </div>

          <div className="sketch__main">
            <p className="sketch__title">Northwind Supply</p>
            <p className="sketch__sub">Account · Enterprise</p>
            <div className="sketch__stats">
              <span><b>$1.2M</b><i /></span>
              <span><b>14</b><i /></span>
              <span><b>92%</b><i /></span>
            </div>
            <div className="sketch__chart">
              {BARS.map((h, i) => (
                <i key={i} style={{ "--h": `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="sketch__assist">
            <p className="sketch__label">Assistant</p>
            <p className="sketch__ask">Pipeline for this account?</p>
            <div className="sketch__card">
              <p>Q3 pipeline</p>
              <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0 26 L14 22 L28 24 L42 15 L56 17 L70 9 L84 11 L100 3" />
              </svg>
            </div>
            <div className="sketch__card sketch__card--action">
              <p>Move deal to Proposal</p>
              <span className="sketch__btn sketch__btn--solid">Approve</span>
              <span className="sketch__btn">Regenerate</span>
            </div>
          </div>
        </div>

        {/* Margin notes, in pen */}
        <svg className="sketch__ink" viewBox="0 0 100 78" aria-hidden="true" focusable="false">
          <path pathLength="1" style={{ "--d": "0.9s" }} d="M61 55.4c1.2-2.4 5.4-3.4 9.2-2.9 3.8.5 5.6 2.6 4.2 4.8-1.8 2.6-7.8 3.3-11.4 2.1-2.6-.9-3.2-2.7-2-4.3" />
          <path pathLength="1" style={{ "--d": "1.3s" }} d="M55 70.5c3.6-1.6 6.6-4.8 8.4-9.4" />
          <path pathLength="1" style={{ "--d": "1.5s" }} d="M61.6 63.4l1.8-2.4 1.6 2.8" />
          <path pathLength="1" style={{ "--d": "1.9s" }} d="M93 7c1.6 5 0 12-6.2 17.4" />
          <path pathLength="1" style={{ "--d": "2.1s" }} d="M85 22.2l1.6 2.4 2.6-0.8" />
        </svg>
        <p className="sketch__note sketch__note--action" aria-hidden="true">a person approves every action</p>
        <p className="sketch__note sketch__note--cards" aria-hidden="true">answers become cards, not chat</p>
      </div>
      <figcaption className="caption">
        <b>Fig. 00</b>
        <span>The CRM assistant, sketched and marked up. It answers about the page you are on, in cards, and waits for approval before it acts. Sample data.</span>
      </figcaption>
    </figure>
  );
}
