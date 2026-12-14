import { useState } from "react";
import ArrowIcon from "./components/ArrowIcon";
import { ProjectCard, projects, workHistory } from "./projects/index";

export default function Work() {
  const [view, setView] = useState<"Projects" | "Resume">("Projects");
  const projectsFitOneRow = projects.length <= 3 && view === "Projects";
  const resumeFitsOnePage = workHistory.length <= 3 && view === "Resume";

  return (
    <section
      className={`min-h-[calc(100vh-230px)] px-5 py-14 text-[#f5f1e8] md:px-10 md:py-20 ${
        projectsFitOneRow ? "work-single-row" : ""
      } ${resumeFitsOnePage ? "work-resume-fitted" : ""}`}
    >
      <div className="work-page-inner mx-auto max-w-[1360px]">
        <div className="work-page-heading mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/50">
              <span className="rounded-full bg-[#1e99d5] px-2.5 py-1 font-semibold text-white">
                Line 3
              </span>
              Work / Experience
            </p>
            <h1 className="font-display text-6xl tracking-[-0.055em] md:text-8xl">
              Selected work
            </h1>
          </div>
          <div className="flex gap-2">
            {(["Projects", "Resume"] as const).map((option) => (
              <button
                className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${
                  view === option
                    ? "border-[#1e99d5] bg-[#1e99d5] text-white"
                    : "border-white/30 text-white/60 hover:border-white hover:text-white"
                }`}
                key={option}
                onClick={() => setView(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {view === "Projects" ? (
          <div className="work-project-grid grid gap-4 md:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard index={index} key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="work-resume-list border-t border-white/25">
            {workHistory.map((job) => (
              <div
                className="work-resume-entry relative grid gap-4 border-b border-white/20 pb-[10px] pl-8 pt-[20px] md:grid-cols-[0.9fr_1fr_1.5fr_0.45fr] md:items-start"
                key={job.company}
              >
                <span
                  aria-hidden="true"
                  className="work-status-light absolute left-0 top-[2.0625rem]"
                >
                  <span
                    className={`work-status-led ${
                      job.date === "Present"
                        ? "work-status-led-current"
                        : "work-status-led-previous"
                    }`}
                  />
                </span>
                <h2 className="font-display text-4xl leading-none tracking-[-0.03em]">
                  {job.company}
                </h2>
                <p
                  className={`text-lg font-medium leading-snug ${
                    job.multilineRole ? "md:-mt-[7px]" : "md:mt-[6px]"
                  }`}
                >
                  {job.role}
                </p>
                <p className="max-w-xl text-base leading-relaxed text-white/55 md:-mt-[8px]">
                  {job.description}
                </p>
                <p className="text-base text-white/45 md:mt-[6px] md:text-right">{job.date}</p>
              </div>
            ))}
            <a
              className="work-resume-contact mt-10 inline-flex items-center gap-3 self-start border-b border-white/50 pb-1 text-sm font-medium"
              href="mailto:chloe@drinkliquidice.dev"
            >
              Request a full resume <ArrowIcon diagonal />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
