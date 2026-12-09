import type { OccasionsData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function OccasionsSection({ data }: { data: OccasionsData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} text={data.text} />
      <div className="grid gap-8 lg:grid-cols-2">
        {data.occasions.map((o) => (
          <article key={o.title} className="group card flex flex-col overflow-hidden sm:flex-row">
            <div className="overflow-hidden sm:w-2/5">
              <Img src={o.image} alt={o.imageAlt} className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-105 sm:aspect-auto" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-2xl text-ink">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{o.text}</p>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">{data.includesTitle}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {o.includes.map((i) => <span key={i} className="rounded-full bg-shell px-3 py-1 text-xs text-ink/75">{i}</span>)}
              </div>
              <a href={data.btnLink} className="mt-6 inline-flex items-center gap-1 self-start text-sm font-semibold text-gold-dark hover:underline">{data.btnText} →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
