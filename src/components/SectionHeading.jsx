export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <h2 className="text-3xl font-extrabold">{title}</h2>
      <p className="mt-3 text-slate-600">{subtitle}</p>
    </div>
  );
}
