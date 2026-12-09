import type { CateringPackagesData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";

export default function CateringPackagesSection({ data }: { data: CateringPackagesData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} text={data.text} />
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        {data.packages.map((p) => (
          <div key={p.name} className="group card relative flex flex-col p-8 ring-gold transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-2">
            {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold text-ink shadow">{data.featuredText}</span>}
            <h3 className="font-serif text-2xl text-ink">{p.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-dark">{p.serves}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.description}</p>
            <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
              {p.items.map((it) => (
                <li key={it} className="flex items-center gap-3 text-sm text-ink/80">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-[11px] text-gold-dark">✓</span>{it}
                </li>
              ))}
            </ul>
            <a href={data.btnLink} className="btn-outline mt-8 group-hover:border-transparent group-hover:bg-gold group-hover:text-ink">{data.btnText}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
