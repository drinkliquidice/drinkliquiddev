import { Link } from "react-router";
import type { JournalEntry } from "./types";

export default function JournalCard({ entry }: { entry: JournalEntry }) {
  return (
    <Link
      className="journal-row group block border-b border-white/20 py-9 md:py-11"
      to={`/journal/${entry.slug}`}
    >
      <div className="mb-4 flex items-center gap-3 text-xs text-white/45">
        <span className="font-medium uppercase tracking-[0.12em] text-[#a21a68]">
          {entry.category}
        </span>
        <span aria-hidden="true">·</span>
        <span>{entry.date}</span>
        <span aria-hidden="true">·</span>
        <span>{entry.read} read</span>
      </div>
      <h2 className="font-display text-3xl leading-tight tracking-[-0.035em] transition-colors group-hover:text-[#a21a68] md:text-4xl">
        {entry.title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
        {entry.excerpt}
      </p>
    </Link>
  );
}
