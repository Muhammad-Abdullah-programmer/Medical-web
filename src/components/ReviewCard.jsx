export default function ReviewCard({ name, text }) {
  return (
    <figure className="rounded-2xl bg-slate-50 p-6">
      <div className="text-amber-500">★★★★★</div>
      <blockquote className="mt-3 text-slate-700 text-sm">{text}</blockquote>
      <figcaption className="mt-4 font-semibold text-sm">{name}</figcaption>
    </figure>
  );
}
