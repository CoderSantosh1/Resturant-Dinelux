import type { AwardsData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icons";

export default function AwardsSection({ data }: { data: AwardsData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.awards.map((a) => (
          <div key={a.year + a.title} className="card flex gap-5 p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
              <Icon name="award" className="h-7 w-7" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark">{a.year}</p>
              <h3 className="mt-1 font-serif text-lg leading-snug text-ink">{a.title}</h3>
              <p className="mt-1 text-sm text-ink/60">{a.organisation}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
