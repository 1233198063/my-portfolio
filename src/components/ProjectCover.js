import { useEffect, useRef } from "react";
import ProjectVisual from "./ProjectVisuals";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;

// The product visual for a project: a real screenshot once `cover.src` is set in content.js,
// otherwise the project's demo. `live` makes the demo usable; without it the demo is a still
// product shot, inert and hidden from assistive tech so the card stays a single link.
export default function ProjectCover({ project, live = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!live && ref.current) ref.current.setAttribute("inert", "");
  }, [live]);

  if (project.cover?.src) {
    return <img src={asset(project.cover.src)} alt={project.cover.alt ?? ""} loading="lazy" />;
  }
  if (live) return <ProjectVisual name={project.visual} />;
  return (
    <div ref={ref} className="cover-still" aria-hidden="true">
      <ProjectVisual name={project.visual} />
    </div>
  );
}
