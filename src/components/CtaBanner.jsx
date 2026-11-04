export default function CtaBanner() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="rounded-3xl bg-teal-600 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold">Need to see a doctor today?</h2>
          <p className="mt-2 text-teal-100">Book online in under a minute.</p>
        </div>
        <a href="#contact" className="px-6 py-3 rounded-xl bg-white text-teal-700 font-semibold hover:bg-teal-50">
          Book Now
        </a>
      </div>
    </section>
  );
}
