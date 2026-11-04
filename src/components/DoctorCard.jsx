export default function DoctorCard({ name, specialty, experience, initials }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center hover:shadow-lg transition">
      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-teal-500 to-sky-500 text-white grid place-items-center text-xl font-bold">
        {initials}
      </div>
      <h3 className="mt-4 font-bold">{name}</h3>
      <p className="text-teal-700 text-sm font-medium">{specialty}</p>
      <p className="text-slate-500 text-xs mt-1">{experience} experience</p>
      <a href="#contact" className="mt-4 inline-block text-sm font-semibold text-teal-700 hover:underline">
        Book a visit →
      </a>
    </div>
  );
}
