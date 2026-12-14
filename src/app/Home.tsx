import { Link } from "react-router";
import ArrowIcon from "./components/ArrowIcon";

export default function Home() {
  return (
    <section className="home-grid mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 py-5 md:px-10 md:py-10">
      <div>
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] md:mb-7">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#007a33] ring-4 ring-[#007a33]/15" />
          Now arriving · Toronto, Ontario
        </p>
        <h1 className="font-display max-w-6xl text-[clamp(2.8rem,8vw,7rem)] leading-[0.88] tracking-[-0.065em]">
          Enjoying the moments between the chaos.
        </h1>
      </div>
      <div className="mt-6 flex flex-col gap-4 border-t border-white/20 pt-4 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-8 md:pt-6">
        <p className="max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
          I&apos;m Chloe—an engineering student and developer interested in transit, algorithms,
          and the occasional intriguing thought.
        </p>
        <Link
          className="group flex items-center gap-3 self-start text-sm font-medium uppercase tracking-[0.12em]"
          to="/work"
        >
          Continue to my work
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#da291c] text-white transition-transform group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </Link>
      </div>
    </section>
  );
}
