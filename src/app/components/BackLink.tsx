import { Link } from "react-router";
import ArrowIcon from "./ArrowIcon";

export default function BackLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-white/60 hover:text-white"
      to={to}
    >
      <span className="flex h-8 w-8 rotate-180 items-center justify-center rounded-full border border-white/30 transition-transform group-hover:-translate-x-1">
        <ArrowIcon />
      </span>
      {children}
    </Link>
  );
}
