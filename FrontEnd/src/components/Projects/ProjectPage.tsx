import { useCallback, useEffect, useMemo, useState } from "react";
import { doneProjects, progressingProjects } from "../../data/projectData";
import DoneProjects from "./DoneProjects";
import ProgressingProjects from "./ProgressingProjects";
import ProjectModal from "./ProjectModal";
import "./projects.css";

export default function ProjectPage() {
  const allProjects = useMemo(
    () => [...doneProjects, ...progressingProjects],
    []
  );

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openAt = useCallback((index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % allProjects.length),
    [allProjects.length]
  );

  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + allProjects.length) % allProjects.length),
    [allProjects.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [isOpen]);

  useEffect(() => {
  const old = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = old;
  };
}, []);

  return (
    <div className="project-page">
      <div className="project-shell">
        <div className="project-shell__title">پروژه‌های نمونه (فرضی)</div>

        <div className="project-columns">
          <DoneProjects
            projects={doneProjects}
            baseIndex={0}
            onOpen={openAt}
          />
          <ProgressingProjects
            projects={progressingProjects}
            baseIndex={doneProjects.length}
            onOpen={openAt}
          />
        </div>
      </div>

      {/* Remount for each record so image and scroll state reset naturally. */}
      {isOpen && <ProjectModal
        key={allProjects[activeIndex]?.page_link}
        open={isOpen}
        project={allProjects[activeIndex]}
        onClose={close}
        onNext={next}
        onPrev={prev}
      />}
    </div>
  );
}
