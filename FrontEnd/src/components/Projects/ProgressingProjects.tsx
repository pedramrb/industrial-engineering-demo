import type { projectArgs } from "../../types/project";
import ProjectCard from "./ProjectCard";

type Props = {
  projects: projectArgs[];
  baseIndex: number;
  onOpen: (index: number) => void;
};

export default function ProgressingProjects({ projects, baseIndex, onOpen }: Props) {
  return (
    <section className="project-column">
      <div className="project-column__header">در حال انجام</div>

      <div className="project-grid">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.page_link}
            project={p}
            onOpen={() => onOpen(baseIndex + i)}
          />
        ))}
      </div>
    </section>
  );
}
