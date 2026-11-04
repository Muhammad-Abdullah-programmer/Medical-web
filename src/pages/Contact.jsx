import AppointmentForm from "../components/AppointmentForm";
import { CONTACT_INFO } from "../data";

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3">
        <AppointmentForm />
      </div>

      <aside className="lg:col-span-2 space-y-4">
        {CONTACT_INFO.map((c) => (
          <div key={c.label} className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-5">
            <div className="text-2xl">{c.icon}</div>
            <div>
              <div className="font-bold text-sm">{c.label}</div>
              <div className="text-sm text-slate-600">{c.value}</div>
            </div>
          </div>
        ))}
      </aside>
    </section>
  );
}
