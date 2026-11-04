import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { SERVICES, STEPS } from "../data";

export default function Services() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-8">
        <SectionHeading title="Medical Services" subtitle="Modern diagnostics and specialist care for every age." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <SectionHeading title="How It Works" subtitle="Simple steps from booking to recovery." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="w-9 h-9 grid place-items-center rounded-full bg-teal-600 text-white font-bold">{i + 1}</div>
              <h3 className="mt-3 font-bold">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
