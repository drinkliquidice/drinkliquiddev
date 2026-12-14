import { Link } from "react-router";
import ArrowIcon from "../components/ArrowIcon";
import SubpageNav from "../components/SubpageNav";
import type { JournalEntry } from "./types";

export default function JournalDetail({ entry }: { entry: JournalEntry }) {
  return (
    <article className="mx-auto max-w-[820px] px-5 py-10 md:px-10 md:py-16">
      <SubpageNav backLabel="All journal entries" backTo="/journal" />
      <header className="mt-12 border-b border-white/20 pb-10 md:pb-12">
        <div className="mb-7 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#a21a68] px-3 py-1.5 font-semibold">Line 4</span>
          <span className="font-medium uppercase tracking-[0.12em] text-[#a21a68]">
            {entry.category}
          </span>
          <span className="text-white/40">
            {entry.date} · {entry.read} read
          </span>
        </div>
        <h1 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.055em]">
          {entry.title}
        </h1>
        <p className="mt-7 text-xl leading-relaxed text-white/60 md:text-2xl">{entry.intro}</p>
      </header>
      <div className="journal-content py-10 md:py-14">
        {entry.content.map((block, index) =>
          block.type === "paragraph" ? (
            <p key={`${entry.slug}-paragraph-${index}`}>{block.text}</p>
          ) : (
            <figure key={`${entry.slug}-image-${index}`}>
              <img alt={block.alt} src={block.src} />
              {block.caption && <figcaption>{block.caption}</figcaption>}
            </figure>
          ),
        )}
      </div>
      <div className="border-t border-white/20 py-9">
        <Link
          className="group inline-flex items-center gap-4 text-sm font-medium uppercase tracking-[0.12em]"
          to="/journal"
        >
          More journal entries
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ffcc33] text-[#0c0e0e] transition-transform group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </Link>
      </div>
    </article>
  );
}
