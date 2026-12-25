import Image from "next/image";
import type { Project } from "@/types";

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div className="project-visual">
      <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 900px) 100vw, 62vw" className="project-screenshot" loading={priority ? "eager" : "lazy"} />
    </div>
  );
}
