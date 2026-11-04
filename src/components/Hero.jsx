import { STATS } from "../data";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-teal-50 via-white to-sky-50">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            Trusted care, 24/7
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
            Your health, in <span className="text-teal-600">expert hands</span>
          </h1>
          <p className="mt-4 text-slate-600 text-lg">
            Modern healthcare with experienced specialists, advanced diagnostics and a team that truly listens.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="px-6 py-3 rounded-xl bg-teal-600 text-white font-semibold shadow-lg shadow-teal-600/20 hover:bg-teal-700">
              Book Appointment
            </a>
            <a href="#doctors" className="px-6 py-3 rounded-xl border border-slate-300 bg-white font-semibold hover:border-teal-600">
              Meet Our Doctors
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="text-3xl font-extrabold text-teal-600">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
