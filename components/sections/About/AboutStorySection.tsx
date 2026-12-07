import type { AboutStoryData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutStorySection({ data }: { data: AboutStoryData }) {
  return (
    <section className="bg-cream py-20 text-ink">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle light align="left" eyebrow={data.tagline} title={data.title} />
          {data.paragraphs.map((p, i) => <p key={i} className={`leading-relaxed text-black/65 ${i ? "mt-4" : ""}`}>{p}</p>)}
          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            {data.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm"><p className="font-serif text-2xl font-bold text-gold-dark sm:text-3xl">{s.value}</p><p className="mt-1 text-xs text-black/55">{s.label}</p></div>
            ))}
          </div>
        </div>
        <Img src={data.image} alt={data.imageAlt} className="aspect-[4/5] w-full rounded-t-full object-cover shadow-2xl" />
      </div>
    </section>
  );
}
