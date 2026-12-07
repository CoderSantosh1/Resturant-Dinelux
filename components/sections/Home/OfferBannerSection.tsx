import Link from "next/link";
import type { OfferBannerData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function OfferBannerSection({ data }: { data: OfferBannerData }) {
  return (
    <section className="container-x py-20">
      <div className="relative grid overflow-hidden rounded-3xl bg-gradient-to-r from-red-900 via-red-800 to-coal lg:grid-cols-2">
        <div className="relative z-10 p-8 sm:p-12">
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{data.badge}</span>
          <h2 className="mt-5 font-serif text-4xl font-bold text-cream sm:text-5xl">{data.titleLine1} <br /> {data.titleLine2}</h2>
          <p className="mt-4 text-cream/80">{data.description} <b className="text-gold">{data.code}</b> {data.descriptionSuffix}</p>
          <Link href={data.btnLink} className="btn-gold mt-6">{data.btnText}</Link>
        </div>
        <Img src={data.image} alt={data.imageAlt} className="h-64 w-full object-cover lg:h-full" />
      </div>
    </section>
  );
}
