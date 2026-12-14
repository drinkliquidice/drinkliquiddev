import { Link } from "react-router";
import ArrowIcon from "./ArrowIcon";
import BackLink from "./BackLink";

export default function SubpageNav({
  backTo,
  backLabel,
}: {
  backTo: string;
  backLabel: string;
}) {
  return (
    <nav aria-label="Subpage navigation" className="flex items-center justify-between gap-5">
      <BackLink to={backTo}>{backLabel}</BackLink>
      <Link
        className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/60 hover:text-white"
        to="/"
      >
        Main page
        <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          <ArrowIcon diagonal />
        </span>
      </Link>
    </nav>
  );
}
