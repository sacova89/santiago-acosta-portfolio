import type { Project } from "../data/portfolio";
import { translations } from "../data/translations";
import { useLanguage } from "../i18n";

const artworkWords: Record<Project["art"], string> = {
  specialized: "SPECIALIZED",
  optimum: "OPTIMUM",
  hr: "HR / FINDER",
  greenriver: "GREENRIVER",
  patprimo: "PATPRIMO",
  koolkats: "KOOL KATS",
  stand: "PROMOTIONAL BOOTH",
};

export function ProjectArtwork({
  project,
  index,
  expanded = false,
}: {
  project: Project;
  index: number;
  expanded?: boolean;
}) {
  const { language } = useLanguage();
  const copy = translations[language].projects;

  if (project.image) {
    return (
      <div className={`project-art project-art--image ${expanded ? "project-art--expanded" : ""}`}>
        <img
          src={project.image}
          alt={`${copy.artworkAlt} ${project.title}`}
          className="project-art__image"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className={`project-art project-art--${project.art} ${expanded ? "project-art--expanded" : ""}`}
      aria-hidden="true"
    >
      <div className="project-art__grid" />
      <span className="project-art__number">{String(index + 1).padStart(2, "0")}</span>
      <span className="project-art__word">{artworkWords[project.art]}</span>
      <div className="project-art__composition">
        <span />
        <span />
        <span />
      </div>
      <span className="project-art__medium">{project.category} · Santiago Acosta</span>
      <span className="project-art__corner" />
    </div>
  );
}
