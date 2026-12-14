import { type CSSProperties } from "react";
import ArrowIcon from "../components/ArrowIcon";
import SubpageNav from "../components/SubpageNav";
import type { Project } from "./types";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 py-10 md:px-10 md:py-16">
      <SubpageNav backLabel="Back to all work" backTo="/work" />
      <header className="mt-12 border-b border-white/20 pb-14 md:pb-20">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/55">
            <span
              className="flex h-9 min-w-9 items-center justify-center rounded-full px-2 font-semibold text-[#0c0e0e]"
              style={{ background: project.accent }}
            >
              {project.line}
            </span>
            {project.type} · {project.year}
          </p>
          <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.82] tracking-[-0.065em]">
            {project.title}
          </h1>
        </div>
      </header>

      <section className="grid gap-10 py-14 md:grid-cols-[0.65fr_1.5fr] md:py-20">
        <p className="text-xs uppercase tracking-[0.16em] text-white/45">Project overview</p>
        <p className="font-display max-w-4xl text-3xl leading-[1.08] tracking-[-0.035em] md:text-5xl">
          {project.overview}
        </p>
      </section>

      <section className="grid gap-10 border-t border-white/15 py-14 md:grid-cols-[0.65fr_1.5fr] md:py-20">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Behind the project</p>
          <p
            className="mt-3 font-display text-2xl tracking-[-0.03em]"
            style={{ color: project.accent }}
          >
            The story
          </p>
        </div>
        <p className="max-w-3xl text-xl leading-relaxed text-white/70 md:text-2xl">{project.story}</p>
      </section>

      <div
        className="route-divider"
        style={{ "--route-color": project.accent } as CSSProperties}
      >
        {project.facts.map(([label, value]) => (
          <div className="route-fact" key={label}>
            <span className="route-fact-dot" />
            <p className="text-xs uppercase tracking-[0.14em] text-white/45">{label}</p>
            <p className="mt-2 font-display text-xl">{value}</p>
          </div>
        ))}
      </div>

      <section className="grid gap-10 border-y border-white/15 py-14 md:grid-cols-[0.65fr_1.5fr] md:py-20">
        <p className="text-xs uppercase tracking-[0.16em] text-white/45">What it is</p>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-white/70 md:text-xl">
          {project.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="grid gap-px bg-white/15 md:grid-cols-3">
        {[
          ["01 / The challenge", project.challenge],
          ["02 / The approach", project.approach],
          ["03 / The outcome", project.outcome],
        ].map(([label, copy]) => (
          <div className="bg-[#111414] p-7 md:min-h-[310px] md:p-9" key={label}>
            <p className="text-xs uppercase tracking-[0.14em]" style={{ color: project.accent }}>
              {label}
            </p>
            <p className="mt-14 text-lg leading-relaxed text-white/65">{copy}</p>
          </div>
        ))}
      </section>

      <section
        className="grid gap-10 border-b border-white/20 py-14 md:grid-cols-[0.65fr_1.5fr] md:py-20"
        id="project-photos"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">
            Links & documentation
          </p>
          {project.links.length > 0 ? (
            <div className="mt-6 flex flex-col items-start gap-3">
              {project.links.map((link) => (
                <a
                  className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition-colors hover:border-white"
                  href={link.url}
                  key={`${link.title}-${link.url}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.title}
                  <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowIcon diagonal />
                  </span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
        {project.photos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {project.photos.map((photo) => (
              <figure className="overflow-hidden bg-[#111414]" key={photo.src}>
                <img
                  alt={photo.alt}
                  className="aspect-[4/3] w-full object-cover"
                  src={photo.src}
                />
                {photo.caption && (
                  <figcaption className="p-4 text-sm leading-relaxed text-white/50">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="flex min-h-56 items-center justify-center border border-dashed border-white/20 bg-white/[0.02] p-8 text-center">
            <div>
              <p className="font-display text-2xl">Project photos</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/45">
                Build photos, interface captures, and process documentation will be added here.
              </p>
            </div>
          </div>
        )}
      </section>

    </article>
  );
}
