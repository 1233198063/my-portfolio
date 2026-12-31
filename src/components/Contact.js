import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
import Reveal from "./Reveal";
import Sticker from "./Sticker";
import "./Contact.css";

const toTop = () => window.scrollTo({ top: 0 });

const city = profile.location.split(",")[0];
const clock = new Intl.DateTimeFormat("en-US", { timeZone: profile.timeZone, hour: "numeric", minute: "2-digit" });

// "3:42 pm in San Jose": ticks on the minute, so it never shows a stale time
function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      timer = setTimeout(() => {
        setNow(new Date());
        schedule();
      }, 60000 - (Date.now() % 60000));
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="contact__time">
      <time dateTime={now.toISOString()}>{clock.format(now).toLowerCase()}</time> in {city}
    </p>
  );
}

// A click copies the address: a mailto opens a desktop mail app most people don't use.
// Without clipboard access the link stays an ordinary mailto.
function Email() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = (event) => {
    if (!navigator.clipboard?.writeText) return;
    event.preventDefault();
    navigator.clipboard.writeText(profile.email).then(
      () => {
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2000);
      },
      () => {
        window.location.href = `mailto:${profile.email}`;
      }
    );
  };

  return (
    <div className="contact__email-wrap">
      <a className="contact__email" href={`mailto:${profile.email}`} onClick={copy}>
        {profile.email}
      </a>
      <span className={`contact__hint${copied ? " is-copied" : ""}`}>
        <span aria-hidden="true">{copied ? "Copied ✓" : "Click to copy"}</span>
        <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
      </span>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="container">
          <Reveal>
            <div className="section-head__rule">
              <span className="eyebrow section-head__folio"><Sticker id="heart" tilt={-10} /> p. 05</span>
              <span className="eyebrow">Contact</span>
            </div>
            <div className="contact__head">
              <h2 id="contact-title" className="contact__title">
                Let&rsquo;s build something{" "}
                <span className="contact__signed">
                  thoughtful.
                  {/* The signature seal, stamped once as the section comes in: the one red on the page */}
                  <span className="contact__seal" aria-hidden="true">YL</span>
                </span>
              </h2>
              <LocalTime />
            </div>
            <div className="contact__row">
              <Email />
              <ul className="contact__links">
                <li>
                  <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </li>
                <li>
                  <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          {/* A button, not "#top": the hash is the route on case-study pages */}
          <button type="button" className="site-footer__top" onClick={toTop}>
            Back to top ↑
          </button>
          {/* The colophon, as at the back of a printed book. Paper and ink follow the theme */}
          <p className="site-footer__colophon">
            Set in Archivo, Geist and Instrument Serif, with notes in Caveat.{" "}
            <span className="colophon__light">
              Paper <span className="colophon__swatch" /> #F3F1F0, plum ink <span className="colophon__swatch colophon__swatch--ink" /> #763C94.
            </span>
            <span className="colophon__dark">
              Paper <span className="colophon__swatch" /> #131013, lavender ink <span className="colophon__swatch colophon__swatch--ink" /> #D0A8E4.
            </span>{" "}
            Designed and built by hand, in React.
          </p>
        </div>
      </footer>
    </>
  );
}
