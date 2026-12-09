import type { StepsData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";

/** Numbered steps — used for "From Farm to Your Plate" and "Catering in 4 Easy Steps" */
export default function StepsSection({ data }: { data: StepsData }) {
  return (
    <section className="bg-shell py-20">
      <div className="container-x">
        <SectionTitle eyebrow={data.tagline} title={data.title} />
        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gold/40 lg:block" />
          {data.steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold bg-card font-serif text-lg font-bold text-gold-dark shadow-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl text-ink">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
