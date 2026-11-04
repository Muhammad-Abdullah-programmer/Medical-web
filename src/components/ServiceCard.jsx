export default function ServiceCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition">
      <div className="w-12 h-12 grid place-items-center rounded-xl bg-teal-50 text-2xl">{icon}</div>
      <h3 className="mt-4 font-bold text-lg">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}
