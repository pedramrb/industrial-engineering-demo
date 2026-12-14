import { useEffect, useMemo, useRef, useState } from "react";
import type { projectArgs } from "../../types/project";

type Props = {
  open: boolean;
  project: projectArgs | undefined;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function ProjectModal({ open, project, onClose, onNext, onPrev }: Props) {
  const descRef = useRef<HTMLDivElement | null>(null);
  const [imageFull, setImageFull] = useState(false);

  const style = useMemo(() => {
    if (!project) return undefined;
    return { "--bg": `url(${project.image_src})` } as React.CSSProperties;
  }, [project]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") onNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") onPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, onNext, onPrev]);

  const onBackdropMouseDown: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const onDescScroll = () => {
    const el = descRef.current;
    if (!el) return;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    setImageFull(atBottom);
  };

  if (!open || !project) return null;

  return (
    <div className="project-modal-backdrop" onMouseDown={onBackdropMouseDown}>
      <div className={`project-modal ${imageFull ? "is-image-full" : ""}`} style={style}>
        <button className="project-modal__close" onClick={onClose} aria-label="بستن">
            <span className="project-modal__closeIcon" aria-hidden="true">✕</span>
        </button>

        <button
            className="project-modal__nav project-modal__nav--prev"
            onClick={onPrev}
            aria-label="پروژه قبلی"
            type="button"
            >
            <span className="project-modal__navIcon" aria-hidden="true">›</span>
            </button>

            <button
            className="project-modal__nav project-modal__nav--next"
            onClick={onNext}
            aria-label="پروژه بعدی"
            type="button"
            >
            <span className="project-modal__navIcon" aria-hidden="true">‹</span>
        </button>

        

        <header className="project-modal__header">
          <h2 className="project-modal__title">{project.title}</h2>
          <div className="project-modal__meta">{project.date}</div>
        </header>

        <div className="project-modal__content">
          <div className="project-modal__desc" ref={descRef} onScroll={onDescScroll}>
            <p className="project-modal__text">{project.text}</p>
          </div>

          <div
            className="project-modal__image"
            role="button"
            tabIndex={0}
            onClick={() => setImageFull(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setImageFull(false);
            }}
            aria-label="بستن حالت تمام صفحه عکس"
          >
            <div className="project-modal__imageInner" aria-hidden="true" />
            <img className="sr-only" src={project.image_src} alt={project.image_alt} />
          </div>
        </div>
      </div>
    </div>
  );
}
