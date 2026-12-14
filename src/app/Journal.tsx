import { JournalCard, posts } from "./journal/index";

export default function Journal() {
  return (
    <section className="mx-auto min-h-[calc(100vh-230px)] max-w-[900px] px-5 py-14 md:px-10 md:py-20">
      <header className="border-b border-white/20 pb-12">
        <p className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/55">
          <span className="rounded-full bg-[#a21a68] px-2.5 py-1 font-semibold text-white">
            Line 4
          </span>
          Notes in transit
        </p>
        <h1 className="mt-7 font-display text-6xl tracking-[-0.055em] md:text-8xl">
          The journal
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
          Short essays about software, transit, and the systems I&apos;m learning to build.
        </p>
      </header>
      <div>
        {posts.map((post) => (
          <JournalCard entry={post} key={post.slug} />
        ))}
      </div>
    </section>
  );
}
