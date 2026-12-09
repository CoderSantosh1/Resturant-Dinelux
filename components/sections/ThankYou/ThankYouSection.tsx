import Link from "next/link";
import type { ThankYouData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function ThankYouSection({ data }: { data: ThankYouData }) {
  return (
    <section className="bg-paper pt-32 pb-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="stagger text-center lg:text-left">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold text-3xl text-ink shadow-lg shadow-gold/30 lg:mx-0">✓</span>
          <p className="eyebrow mt-6">{data.tagline}</p>
          <h1 className="mt-3 font-serif text-5xl font-bold text-ink sm:text-6xl">{data.title}</h1>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink/70 lg:mx-0">{data.text}</p>
          <div className="card mx-auto mt-8 max-w-lg p-6 text-left lg:mx-0">
            <h2 className="font-serif text-xl text-ink">{data.stepsTitle}</h2>
            <ol className="mt-4 space-y-3">
              {data.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3 text-sm text-ink/75">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold text-xs font-semibold text-gold-dark">{i + 1}</span>{s}
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href={data.primaryBtnLink} className="btn-gold">{data.primaryBtnText}</Link>
            <Link href={data.secondaryBtnLink} className="btn-outline">{data.secondaryBtnText}</Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <Img src={data.image} alt={data.imageAlt} className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
        </div>
      </div>
    </section>
  );
}
