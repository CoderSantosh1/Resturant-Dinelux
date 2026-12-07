import Link from "next/link";
import type { OrderHeroData } from "@/type/section";
import Img from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icons";

export default function OrderHeroSection({ data }: { data: OrderHeroData }) {
  return (
    <section className="relative overflow-hidden pt-24">
      <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-2">
        <div className="animate-fade-up text-center lg:text-left">
          <p className="eyebrow">{data.tagline}</p>
          <h1 className="mt-3 font-serif text-5xl font-bold text-cream sm:text-6xl">{data.title}</h1>
          <p className="mt-2 text-xl text-gold">{data.subtitle}</p>
          <p className="mx-auto mt-5 max-w-md text-cream/65 lg:mx-0">{data.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={data.primaryBtnLink} className="btn-gold">{data.primaryBtnText}</a>
            <Link href={data.secondaryBtnLink} className="btn-outline">{data.secondaryBtnText}</Link>
          </div>
        </div>
        <Img src={data.image} alt={data.imageAlt} className="animate-floaty mx-auto aspect-square w-full max-w-lg rounded-3xl object-cover shadow-2xl" />
      </div>
      <div className="container-x grid gap-4 pb-8 sm:grid-cols-3">
        {data.perks.map((p) => (
          <div key={p.text} className="card-dark flex items-center gap-3 p-4 text-sm text-cream/80"><Icon name={p.icon} className="h-6 w-6 text-gold" />{p.text}</div>
        ))}
      </div>
    </section>
  );
}
