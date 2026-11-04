import { NAV_LINKS } from "../data";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-8">
      <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="text-white font-bold text-lg">✚ MedCare</div>
          <p className="mt-2 text-slate-400">Compassionate, modern healthcare for the whole family.</p>
        </div>
        <div className="flex flex-col gap-2">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-white">{l.label}</a>
          ))}
        </div>
        <p className="text-slate-400">
          For emergencies call <span className="text-white font-semibold">1122</span> or visit the nearest hospital.
        </p>
      </div>
      <div className="border-t border-slate-800 text-center text-xs py-4 text-slate-500">
        © {new Date().getFullYear()} MedCare Clinic. All rights reserved.
      </div>
    </footer>
  );
}
