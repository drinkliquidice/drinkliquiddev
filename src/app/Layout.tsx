import { type CSSProperties } from "react";
import { Link, Outlet, useLocation } from "react-router";
import chloeAvatar from "../assets/chloe-avatar.png";

const navItems = [
  {
    label: "Home",
    shortLabel: "Home",
    path: "/",
    line: "1",
    color: "#ffcc33",
  },
  {
    label: "About me",
    shortLabel: "About",
    path: "/about",
    line: "2",
    color: "#007a33",
  },
  {
    label: "Work",
    shortLabel: "Work",
    path: "/work",
    line: "3",
    color: "#1e99d5",
  },
  {
    label: "Journal",
    shortLabel: "Journal",
    path: "/journal",
    line: "4",
    color: "#a21a68",
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0c0e0e]/95 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[auto_1fr] items-center gap-4 px-5 py-5 md:grid-cols-3 md:gap-8 md:px-10 md:py-7">
        <div className="flex w-fit shrink-0 items-center gap-3 rounded-full border border-white/35 px-2 py-1.5 pr-4 font-display text-lg tracking-[-0.03em]">
          <img
            alt=""
            className="h-7 w-7 rounded-full border border-[#f5f1e8] object-cover"
            src={chloeAvatar}
          />
          <span className="hidden sm:inline">Chloe Zhao</span>
        </div>
        <div className="min-w-0 md:col-start-3">
          <TransitNav />
        </div>
      </div>
    </header>
  );
}

function TransitNav() {
  const location = useLocation();
  const currentIndex = Math.max(
    0,
    navItems.findIndex(
      (item) =>
        item.path === location.pathname ||
        (item.path !== "/" && location.pathname.startsWith(`${item.path}/`)),
    ),
  );

  return (
    <nav aria-label="Site routes" className="page-route">
      <div className="route-track flex w-full items-start justify-between">
        {navItems.map((item, index) => (
          <Link
            className="route-stop group"
            key={item.path}
            style={{ "--stop-color": item.color } as CSSProperties}
            to={item.path}
          >
            <span
              className={`route-dot ${index === currentIndex ? "route-dot-active" : ""} ${
                index <= currentIndex ? "route-dot-passed" : ""
              }`}
            >
              <span>{item.line}</span>
            </span>
            <span className="route-label">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 py-8 text-[#f5f1e8] md:px-10">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Chloe Zhao · Toronto, ON</p>
        <div className="flex gap-6">
          <a className="nav-link" href="mailto:chloe@drinkliquidice.dev">
            Email
          </a>
          <a className="nav-link" href="https://www.linkedin.com/in/chlozhao/">
            LinkedIn
          </a>
          <a className="nav-link" href="https://github.com/drinkliquidice">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/about";
  const isWorkIndex = location.pathname === "/work";

  return (
    <div
      className={`flex bg-[#0c0e0e] text-[#f5f1e8] selection:bg-[#ffcc33] selection:text-[#111111] ${
        isHome ? "h-dvh flex-col overflow-hidden" : "min-h-screen flex-col"
      }`}
    >
      <Header />
      <main className={`transit-canvas ${isHome || isAbout || isWorkIndex ? "min-h-0 flex-1" : ""}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
