import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1360px] flex-col items-start justify-center px-5 md:px-10">
      <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[#da291c]">Route not found</p>
      <h1 className="font-display text-6xl tracking-[-0.05em] md:text-8xl">This train is out of service.</h1>
      <Link className="mt-8 rounded-full bg-[#ffcc33] px-6 py-3 text-sm font-medium text-[#111111]" to="/">Return home</Link>
    </section>
  );
}
