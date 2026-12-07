import type { DirectionsData } from "@/type/section";

export default function DirectionsSection({ data }: { data: DirectionsData }) {
  return (
    <section className="container-x pb-16">
      <h2 className="mb-6 font-serif text-3xl text-cream">{data.title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {data.items.map((it) => (
          <div key={it.title} className="card-dark p-6"><h3 className="font-serif text-xl text-gold">{it.title}</h3><p className="mt-2 text-sm text-cream/65">{it.text}</p></div>
        ))}
      </div>
    </section>
  );
}
