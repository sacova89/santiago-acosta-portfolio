import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import { projectsByLanguage, type Project, type ProjectSection } from "../data/portfolio";
import { translations } from "../data/translations";
import { useLanguage } from "../i18n";
import { ProjectArtwork } from "./ProjectArtwork";
import { Button } from "./ui/button";

type ProjectFilter = ProjectSection | "all";
const projectFilters: ProjectFilter[] = ["web", "spatial", "design", "all"];

export function ProjectGallery() {
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selectedArt, setSelectedArt] = useState<Project["art"] | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("web");
  const { language } = useLanguage();
  const projects = projectsByLanguage[language];
  const copy = translations[language].projects;
  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.section === activeFilter);
  const selected = projects.find((project) => project.art === selectedArt) ?? null;
  const reduceMotion = useReducedMotion();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 550, damping: 38, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 550, damping: 38, mass: 0.35 });

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedArt(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selected]);

  const moveCursor = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    cursorX.set(event.clientX);
    cursorY.set(event.clientY);
  };

  return (
    <>
      <div className="project-filters" role="group" aria-label={copy.filterLabel}>
        {projectFilters.map((filter) => {
          const count =
            filter === "all"
              ? projects.length
              : projects.filter((project) => project.section === filter).length;

          return (
            <button
              className={`project-filter ${activeFilter === filter ? "project-filter--active" : ""}`}
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              <span>{copy.filters[filter]}</span>
              <span className="project-filter__count">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-section-heading" aria-live="polite">
        <h3>{copy.sectionTitles[activeFilter]}</h3>
      </div>

      <div className="projects-grid" data-count={visibleProjects.length}>
        {visibleProjects.map((project, index) => (
          <motion.article
            className={`project-card project-card--${index + 1}`}
            key={project.art}
            initial={reduceMotion ? false : { opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : (index % 2) * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button
              type="button"
              variant="ghost"
              className="project-card__button h-auto whitespace-normal rounded-none shadow-none"
              aria-label={`${copy.viewProject}: ${project.title}`}
              onClick={() => setSelectedArt(project.art)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setCursorVisible(true);
              }}
              onPointerMove={moveCursor}
              onPointerLeave={() => setCursorVisible(false)}
            >
              <div className="project-card__media">
                <ProjectArtwork project={project} index={index} />
                <span className="project-card__open">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <div className="project-card__info">
                <div>
                  <span className="project-card__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project-card__tag">{project.category}</span>
              </div>
            </Button>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {cursorVisible && !reduceMotion && (
          <motion.div
            className="project-cursor"
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {copy.cursorLabel} <ArrowUpRight size={20} strokeWidth={1.7} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal"
            role="presentation"
            onClick={() => setSelectedArt(null)}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="project-modal__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              onClick={(event) => event.stopPropagation()}
              initial={reduceMotion ? false : { opacity: 0, y: 45, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                variant="ghost"
                className="project-modal__close p-0 shadow-none"
                type="button"
                onClick={() => setSelectedArt(null)}
                aria-label={copy.closeProject}
                autoFocus
              >
                <X size={22} />
              </Button>
              <ProjectArtwork
                project={selected}
                index={projects.findIndex((project) => project.art === selected.art)}
                expanded
              />
              <div className="project-modal__content">
                <span className="project-card__tag">{selected.category}</span>
                <h3 id="project-dialog-title">{selected.title}</h3>
                <p>{selected.description}</p>
                <div className="project-modal__role">
                  <span>{copy.contribution}</span>
                  <p>{selected.role}</p>
                </div>
                <a
                  href={`mailto:diproyectoscom@gmail.com?subject=${encodeURIComponent(`${copy.emailSubject} ${selected.title}`)}`}
                >
                  {copy.contactCta} <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
