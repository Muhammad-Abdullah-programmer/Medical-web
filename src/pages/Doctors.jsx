import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import DoctorCard from "../components/DoctorCard";
import { DOCTORS } from "../data";

const SPECIALTIES = ["All", ...new Set(DOCTORS.map((d) => d.specialty))];

export default function Doctors() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? DOCTORS : DOCTORS.filter((d) => d.specialty === filter);

  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <SectionHeading title="Meet Our Doctors" subtitle="Board-certified specialists dedicated to your wellbeing." />

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
        {SPECIALTIES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition ${
              filter === s
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-white border-slate-300 text-slate-600 hover:border-teal-600"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((d) => <DoctorCard key={d.name} {...d} />)}
      </div>
    </section>
  );
}
