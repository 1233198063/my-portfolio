import { useEffect, useRef } from "react";
import { featuredProjects, profile } from "./data/content";
import useHashRoute from "./hooks/useHashRoute";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Studio from "./components/Studio";
import About from "./components/About";
import Archive from "./components/Archive";
import Contact from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import NotFound from "./components/NotFound";

const HOME_TITLE = `${profile.name} — ${profile.role}`;

function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Studio />
      <About />
      <Archive />
    </>
  );
}

const skipToMain = (event) => {
  event.preventDefault();
  document.getElementById("main")?.focus();
};

function App() {
  const route = useHashRoute();
  const project = route.page === "case" ? featuredProjects.find((p) => p.id === route.id) : null;
  // "#/work/<id>" for a project that isn't there
  const missing = route.page === "case" && !project;
  const pageKey = project ? project.id : missing ? "not-found" : "home";
  const first = useRef(true);

  // A new page starts at its top; a section link (#work) lands on its section once home has rendered.
  useEffect(() => {
    document.title = project
      ? `${project.title} — Case study · ${profile.name}`
      : missing
        ? `Page not found · ${profile.name}`
        : HOME_TITLE;
    const isFirst = first.current;
    first.current = false;
    const target = !project && window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    // On first load the browser looked for the anchor before React rendered it
    if (target) target.scrollIntoView?.({ behavior: "instant", block: "start" });
    else if (!isFirst) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pageKey, project, missing]);

  return (
    <>
      {/* Focuses <main> without touching the hash, which would leave a case-study page */}
      <a className="skip-link" href="#main" onClick={skipToMain}>Skip to content</a>
      <Header pageKey={pageKey} />
      <main id="main" key={pageKey} className="page" tabIndex={-1}>
        {project ? <CaseStudy project={project} /> : missing ? <NotFound /> : <Home />}
      </main>
      <Contact />
    </>
  );
}

export default App;
