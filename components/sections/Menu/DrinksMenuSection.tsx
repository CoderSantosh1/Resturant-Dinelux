import type { DrinksData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function DrinksMenuSection({ data }: { data: DrinksData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} text={data.text} />
      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-t-full rounded-b-3xl shadow-xl">
            <Img src={data.image} alt={data.imageAlt} className="aspect-[3/4] w-full object-cover" />
          </div>
          <p className="mt-5 text-center text-xs text-ink/55">{data.note}</p>
        </div>

        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:col-span-2">
          {data.groups.map((g) => (
            <div key={g.title}>
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl text-ink">{g.title}</h3>
                <span className="h-px flex-1 bg-gold/40" />
              </div>
              <ul className="mt-5 space-y-5">
                {g.items.map((it) => (
                  <li key={it.name}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-ink">{it.name}</span>
                      <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/20" />
                      <span className="text-xs italic text-gold-dark">{it.note}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink/65">{it.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
