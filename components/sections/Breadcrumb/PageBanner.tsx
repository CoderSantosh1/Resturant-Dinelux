import Link from "next/link";
import type { PageBannerData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function PageBanner({ data }: { data: PageBannerData }) {
  return (
    <section className="relative flex min-h-[46vh] items-end overflow-hidden pt-24 pb-14 sm:min-h-[52vh]">
      <Img src={data.backgroundImage} alt={data.backgroundImageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="container-x relative stagger text-shadow text-center">
        <p className="eyebrow !text-gold-light">{data.tagline}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-cream sm:text-5xl lg:text-6xl">{data.title}</h1>
        <nav aria-label="Breadcrumb" className="mx-auto mt-4 flex w-fit items-center gap-2 text-sm text-cream/60">
          {data.breadcrumbs.map((b, i) => (
            <span key={b.label} className="flex items-center gap-2">
              {i > 0 && <span>/</span>}
              {b.url ? <Link href={b.url} className="hover:text-gold">{b.label}</Link> : <span className="text-gold">{b.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
