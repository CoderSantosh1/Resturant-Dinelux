import type { IconCardsData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icons";

/** Icon cards grid — used for About "Our Values" and Careers "Perks & Benefits" */
export default function ValuesSection({ data, center = true }: { data: IconCardsData; center?: boolean }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((v) => (
          <div key={v.title} className={`card-dark p-6 ${center ? "text-center" : ""}`}>
            <span className={`grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold ${center ? "mx-auto" : ""}`}><Icon name={v.icon} className="h-7 w-7" /></span>
            <h3 className="mt-4 font-serif text-xl text-cream">{v.title}</h3><p className="mt-2 text-sm text-cream/60">{v.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
