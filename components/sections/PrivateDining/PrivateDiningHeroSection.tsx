import type { HeroSimpleData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function PrivateDiningHeroSection({ data }: { data: HeroSimpleData }) {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-20">
      <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent" />
      <div className="container-x relative stagger text-shadow">
        <p className="eyebrow">{data.tagline}</p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-cream sm:text-6xl">{data.title}</h1>
        {data.subtitle && <p className="mt-2 text-xl text-gold">{data.subtitle}</p>}
        <p className="mt-4 max-w-md text-cream/70">{data.description}</p>
        <a href={data.btnLink} className="btn-gold mt-8">{data.btnText}</a>
      </div>
    </section>
  );
}
