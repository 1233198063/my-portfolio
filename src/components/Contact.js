import { profile } from "../data/content";
import Reveal from "./Reveal";
import "./Contact.css";

const toTop = () => window.scrollTo({ top: 0 });

export default function Contact() {
  return (
    <>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="container">
          <Reveal>
            <div className="section-head__rule">
              <span className="eyebrow">05</span>
              <span className="eyebrow">Contact</span>
            </div>
            <h2 id="contact-title" className="contact__title">
              Let&rsquo;s build something <em>thoughtful</em>.
            </h2>
            <div className="contact__row">
              <a className="contact__email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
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
          <p>© {new Date().getFullYear()} {profile.name} · Designed and built by hand, in code.</p>
          {/* A button, not "#top": the hash is the route on case-study pages */}
          <button type="button" className="site-footer__top" onClick={toTop}>
            Back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}
