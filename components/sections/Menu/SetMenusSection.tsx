import Link from "next/link";
import type { SetMenusData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function SetMenusSection({ data }: { data: SetMenusData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} text={data.text} />
      <div className="grid gap-8 md:grid-cols-2">
        {data.menus.map((m) => (
          <article key={m.name} className="group card relative flex flex-col overflow-hidden ring-gold transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-2">
            <div className="relative overflow-hidden">
              <Img src={m.image} alt={m.imageAlt} className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-ink shadow-sm">{m.time}</span>
              {m.featured && <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink shadow">{data.featuredText}</span>}
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-ink">{m.name}</h3>
              <p className="mt-1 text-sm text-gold-dark">{m.note}</p>
              <ul className="mt-5 flex-1 space-y-3">
                {m.courses.map((c) => (
                  <li key={c.course} className="flex items-baseline gap-3 text-sm">
                    <span className="w-28 shrink-0 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/50">{c.course}</span>
                    <span className="text-ink/80">{c.dish}</span>
                  </li>
                ))}
              </ul>
              <Link href={data.btnLink} className="btn-outline mt-7 self-start group-hover:border-transparent group-hover:bg-gold group-hover:text-ink">{data.btnText}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
