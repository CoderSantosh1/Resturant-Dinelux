import Link from "next/link";
import type { HomeHeroData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function HomeHero({ data }: { data: HomeHeroData }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden text-center">
      <Img src={data.bgImage} alt={data.bgImageAlt} className="absolute inset-0 h-full w-full scale-105 object-cover" />
      <div className="absolute inset-0 bg-ink/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,9,6,0.45)_0%,transparent_70%)]" />

      <div className="container-x relative stagger text-shadow px-6">
        <p className="eyebrow">{data.tagline}</p>
        <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl font-bold leading-[1.05] text-cream sm:text-7xl lg:text-8xl">
          {data.titleLine1} <span className="block italic text-gold">{data.titleLine2}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base text-cream/75 sm:text-lg">{data.description}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href={data.primaryBtnLink} className="btn-gold">{data.primaryBtnText}</Link>
          <Link href={data.secondaryBtnLink} className="btn-outline">{data.secondaryBtnText}</Link>
        </div>
      </div>

      <a href="#next" aria-label="Scroll down" className="absolute bottom-8 left-1/2 flex h-12 w-7 -translate-x-1/2 justify-center rounded-full border border-cream/40 pt-2">
        <span className="h-2.5 w-1 animate-bounce rounded-full bg-gold" />
      </a>
    </section>
  );
}
