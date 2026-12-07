import type { HeroSimpleData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function CareerIntroSection({ data }: { data: HeroSimpleData }) {
  return (
    <section className="relative overflow-hidden pt-24">
      <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
      <div className="container-x relative py-24">
        <p className="eyebrow">{data.tagline}</p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-cream sm:text-6xl">{data.title}</h1>
        <p className="mt-4 max-w-md text-cream/70">{data.description}</p>
        <a href={data.btnLink} className="btn-gold mt-8">{data.btnText}</a>
      </div>
    </section>
  );
}
