import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ReviewCard from "../components/ReviewCard";
import CtaBanner from "../components/CtaBanner";
import { SERVICES, REVIEWS } from "../data";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <SectionHeading title="Our Services" subtitle="Comprehensive care under one roof." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.slice(0, 3).map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
        <div className="text-center mt-8">
          <a href="#services" className="font-semibold text-teal-700 hover:underline">View all services →</a>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <SectionHeading title="What Patients Say" subtitle="Real stories from people we have cared for." />
          <div className="grid md:grid-cols-3 gap-5">
            {REVIEWS.map((r) => <ReviewCard key={r.name} {...r} />)}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
