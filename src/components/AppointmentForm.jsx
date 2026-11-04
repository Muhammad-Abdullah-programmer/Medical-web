import { useState } from "react";
import { SERVICES } from "../data";

const INITIAL = { name: "", email: "", phone: "", dept: SERVICES[0].title, date: "", message: "" };
const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500";

export default function AppointmentForm() {
  const [form, setForm] = useState(INITIAL);
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend / email service here
    console.log(form);
    setSent(true);
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8">
      <h1 className="text-2xl font-extrabold">Book an Appointment</h1>
      <p className="text-slate-600 text-sm mt-1">Fill in the form and we will confirm by phone or email.</p>

      {sent ? (
        <div className="mt-6 rounded-xl bg-teal-50 text-teal-800 p-6">
          <div className="font-bold">Thank you, {form.name || "patient"}! ✅</div>
          <p className="text-sm mt-1">Your request for {form.dept} has been received.</p>
          <button
            onClick={() => { setForm(INITIAL); setSent(false); }}
            className="mt-3 text-sm font-semibold underline"
          >
            Book another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid sm:grid-cols-2 gap-4">
          <input required placeholder="Full name" className={field} value={form.name} onChange={update("name")} />
          <input required type="email" placeholder="Email" className={field} value={form.email} onChange={update("email")} />
          <input required placeholder="Phone" className={field} value={form.phone} onChange={update("phone")} />
          <input required type="date" className={field} value={form.date} onChange={update("date")} />
          <select className={`${field} sm:col-span-2`} value={form.dept} onChange={update("dept")}>
            {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
          <textarea
            rows="4"
            placeholder="Describe your symptoms (optional)"
            className={`${field} sm:col-span-2`}
            value={form.message}
            onChange={update("message")}
          />
          <button className="sm:col-span-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700">
            Confirm Appointment
          </button>
        </form>
      )}
    </div>
  );
}
