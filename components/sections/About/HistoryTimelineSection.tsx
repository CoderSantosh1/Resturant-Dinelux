import type { TimelineData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";

export default function HistoryTimelineSection({ data }: { data: TimelineData }) {
  return (
    <section className="bg-shell py-20">
      <div className="container-x">
        <SectionTitle eyebrow={data.tagline} title={data.title} />
        <ol className="relative mx-auto max-w-3xl border-l border-gold/30 pl-8">
          {data.items.map((t) => (
            <li key={t.year} className="relative mb-8 last:mb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rotate-45 border-2 border-gold bg-paper" />
              <p className="font-serif text-2xl text-gold-dark">{t.year}</p><p className="text-ink/75">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
