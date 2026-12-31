import { useEffect, useRef } from "react";
import ProjectVisual from "./ProjectVisuals";
import AttentionCompare from "./AttentionCompare";
import CareerPathMap from "./CareerPathMap";

const asset = (src) => `${process.env.PUBLIC_URL}/${src}`;

// The product visual for a project: a real screenshot (`cover.src`), a purpose-built cover
// visual (`cover.visual`), or else the project's demo. `live` makes it usable; without it the
// visual is a still, inert and hidden from assistive tech so the card stays a single link.
export default function ProjectCover({ project, live = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!live && ref.current) ref.current.setAttribute("inert", "");
  }, [live]);

  if (project.cover?.src) {
    return <img src={asset(project.cover.src)} alt={project.cover.alt ?? ""} loading="lazy" />;
  }
  const visual =
    project.cover?.visual === "attention" ? (
      <AttentionCompare images={project.cover.images} interactive={live} />
    ) : project.cover?.visual === "career-path" ? (
      <CareerPathMap />
    ) : (
      <ProjectVisual name={project.visual} />
    );
  if (live) return visual;
  return (
    <div ref={ref} className="cover-still" aria-hidden="true">
      {visual}
    </div>
  );
}
