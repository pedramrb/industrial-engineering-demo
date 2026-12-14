import type { projectArgs } from "../../types/project";

type Props = {
  project: projectArgs;
  onOpen: () => void;
};

export default function ProjectCard({ project, onOpen }: Props) {
  const style = {
    "--bg": `url(${project.image_src})`,
  } as React.CSSProperties;

  const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <div
      className="project-card"
      style={style}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      aria-label={project.title}
    >
      <div className="project-card__media" aria-hidden="true" />
      <img className="sr-only" src={project.image_src} alt={project.image_alt} />

      <div className="project-card__header">
        <h3 className="project-card__title">{project.title}</h3>
      </div>

      <div className="project-card__cta">
        <span>برای توضیحات کلیک کنید</span>
      </div>

      <div className="project-card__footer">
        <p className="project-card__date">{project.date}</p>
      </div>

      <svg
        className="project-card__border"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect x="1.5" y="1.5" width="97" height="97" rx="14" ry="14" />
      </svg>
    </div>
  );
}
