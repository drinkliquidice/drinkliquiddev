import { Link } from "react-router";
import ArrowIcon from "../components/ArrowIcon";
import type { Project } from "./types";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link
      className="project-card work-project-card group flex min-h-[450px] flex-col justify-between border border-white/15 bg-[#111414] p-7 text-white"
      style={{
        borderTopColor: project.accent,
        borderTopWidth: "4px",
      }}
      to={`/work/${project.slug}`}
    >
      <div className="flex justify-between text-xs uppercase tracking-[0.14em]">
        <span>
          0{index + 1} / {project.type}
        </span>
        <span>{project.year}</span>
      </div>
      <div>
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="font-display text-5xl tracking-[-0.05em]">{project.title}</h2>
          <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
            <ArrowIcon diagonal />
          </span>
        </div>
        <p className="leading-relaxed opacity-70">{project.description}</p>
      </div>
    </Link>
  );
}
