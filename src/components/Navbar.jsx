import { Github } from "lucide-react";
import { profile } from "../data/profile.js";

const navItems = [
  ["Home", "#home"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3 focus-ring">
          <span className="grid h-10 w-10 place-items-center rounded border border-signal/30 bg-signal/10 text-sm font-bold text-signal">
            GU
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Gaurav Upadhyay</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="rounded px-3 py-2 text-sm text-slate-300 transition hover:text-white focus-ring">
              {label}
            </a>
          ))}
        </div>
        <a href={profile.github} className="btn-secondary shrink-0" target="_blank" rel="noreferrer">
          <Github className="h-4 w-4" aria-hidden="true" />
          View GitHub
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
