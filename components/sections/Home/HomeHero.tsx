import Link from "next/link";
import type { HomeHeroData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function HomeHero({ data }: { data: HomeHeroData }) {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Img src={data.bgImage} alt={data.bgImageAlt} className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      {/* Shade only behind the text on the left; the photo stays bright on the right. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#15110b]/90 via-[#15110b]/55 to-transparent" />
      <div className="absolute inset-0 bg-[#15110b]/45 lg:hidden" />

      <div className="container-x relative pt-20">
        <div className="stagger text-shadow max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-light sm:text-sm">{data.tagline}</p>
          <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            {data.titleLine1}
            <span className="block text-gold-light">{data.titleLine2}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{data.description}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href={data.primaryBtnLink} className="btn-gold !px-8 !py-3.5 shadow-xl shadow-gold/40">{data.primaryBtnText}</Link>
            <Link href={data.secondaryBtnLink} className="btn-outline-light !border-gold-light/70 bg-black/20 !px-8 !py-3.5">{data.secondaryBtnText}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
