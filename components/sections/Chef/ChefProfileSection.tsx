import Link from "next/link";
import type { ChefProfileData } from "@/type/section";
import Img from "@/components/ui/Img";
import { SocialLinks } from "@/components/ui/Icons";

export default function ChefProfileSection({ data }: { data: ChefProfileData }) {
  return (
    <>
      <section className="relative overflow-hidden pt-24">
        <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="container-x relative grid items-center gap-10 py-16 lg:grid-cols-2">
          <Img src={data.image} alt={data.imageAlt} className="mx-auto aspect-[4/5] w-full max-w-md rounded-3xl object-cover shadow-2xl" />
          <div className="animate-fade-up text-center lg:text-left">
            <p className="eyebrow">{data.tagline}</p>
            <h1 className="mt-3 font-serif text-5xl font-bold text-cream sm:text-6xl">{data.title}</h1>
            <p className="mt-2 text-gold">{data.subtitle}</p>
            <p className="mx-auto mt-6 max-w-lg leading-relaxed text-cream/70 lg:mx-0">{data.description}</p>
            <p className="mt-6 font-script text-5xl text-gold">{data.signature}</p>
            <div className="mt-6 flex justify-center gap-3 lg:justify-start">
              <SocialLinks items={data.social} className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink hover:bg-gold-light" />
            </div>
            <Link href={data.btnLink} className="btn-outline mt-8">{data.btnText}</Link>
          </div>
        </div>
      </section>
      <section className="container-x pt-20">
        <div className="grid gap-6 text-center sm:grid-cols-3">
          {data.stats.map((s) => (
            <div key={s.label} className="card-dark p-8"><p className="font-serif text-4xl text-gold">{s.value}</p><p className="mt-2 text-sm text-cream/60">{s.label}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
