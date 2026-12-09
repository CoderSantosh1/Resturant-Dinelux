import type { PressData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";

export default function PressSection({ data }: { data: PressData }) {
  return (
    <section className="bg-shell py-20">
      <div className="container-x">
        <SectionTitle eyebrow={data.tagline} title={data.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {data.quotes.map((q) => (
            <figure key={q.publication} className="card flex flex-col p-8">
              <span aria-hidden className="font-serif text-6xl leading-none text-gold">“</span>
              <blockquote className="mt-2 flex-1 font-serif text-xl italic leading-relaxed text-ink">{q.quote}</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="font-semibold text-ink">{q.publication}</p>
                <p className="text-sm text-ink/55">{q.date}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
