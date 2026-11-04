import { useState } from "react";
import { NAV_LINKS } from "../data";

export default function Navbar({ page }) {
  const [open, setOpen] = useState(false);

  const NavLink = ({ id, label }) => (
    <a
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
        page === id ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:text-teal-700"
      }`}
    >
      {label}
    </a>
  );

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-teal-600 text-white">✚</span>
          MedCare
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.slice(0, 3).map((l) => <NavLink key={l.id} {...l} />)}
          <a
            href="#contact"
            className="ml-3 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700"
          >
            Book Appointment
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg border border-slate-200"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-4 pb-4">
          {NAV_LINKS.map((l) => <NavLink key={l.id} {...l} />)}
        </div>
      )}
    </header>
  );
}
