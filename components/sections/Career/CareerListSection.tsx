import type { JobsData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";

export default function CareerListSection({ data }: { data: JobsData }) {
  return (
    <section id={data.anchorId} className="scroll-mt-24 bg-coal py-16">
      <div className="container-x">
        <SectionTitle eyebrow={data.tagline} title={data.title} />
        <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10">
          {data.jobs.map((j) => (
            <div key={j.title} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div><h3 className="font-serif text-xl text-cream">{j.title}</h3><p className="text-sm text-cream/55">{j.location}</p></div>
              <div className="flex items-center gap-3"><span className="rounded-full bg-gold/15 px-3 py-1 text-xs text-gold">{j.type}</span><a href={data.applyLink} className="btn-outline !py-2">{data.applyText}</a></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
