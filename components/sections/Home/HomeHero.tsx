import Link from "next/link";
import type { HomeHeroData } from "@/type/section";
import Img from "@/components/ui/Img";
import { Play } from "@/components/ui/Icons";

export default function HomeHero({ data }: { data: HomeHeroData }) {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-20">
      <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
      <div className="container-x relative grid items-center gap-10 py-12 lg:grid-cols-2">
        <div className="animate-fade-up text-center lg:text-left">
          <p className="eyebrow">{data.tagline}</p>
          <h1 className="mt-4 font-serif text-5xl font-bold leading-tight text-cream sm:text-6xl xl:text-7xl">
            {data.titleLine1} <br /><span className="text-gold">{data.titleLine2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-cream/70 lg:mx-0">{data.description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href={data.primaryBtnLink} className="btn-gold">{data.primaryBtnText}</Link>
            {/* <Link href={data.secondaryBtnLink} className="group flex items-center gap-3 text-sm text-cream">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-ink"><Play /></span>
              {data.secondaryBtnText}
            </Link> */}
          </div>
          {/* <div className="mt-10 flex justify-center gap-8 lg:justify-start">
            {data.stats.map((s) => (
              <div key={s.label}><p className="font-serif text-3xl text-gold">{s.value}</p><p className="text-xs uppercase tracking-widest text-cream/50">{s.label}</p></div>
            ))}
          </div> */}
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-6 rounded-full bg-gold/20 blur-3xl" />
          <Img src={data.heroImage} alt={data.heroImageAlt} className="animate-floaty relative aspect-square w-full rounded-full border-4 border-gold/30 object-cover shadow-2xl" />
        </div>
      </div>
    </section> 
    
  );
}
