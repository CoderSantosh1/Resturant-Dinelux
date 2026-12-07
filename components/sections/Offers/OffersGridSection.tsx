import Link from "next/link";
import type { OffersData } from "@/type/section";
import Img from "@/components/ui/Img";
import CopyCode from "@/components/ui/CopyCode";

export default function OffersGridSection({ data }: { data: OffersData }) {
  return (
    <>
      <section className="container-x grid gap-6 py-16 md:grid-cols-2">
        {data.offers.map((o) => (
          <div key={o.code} className={`grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${o.gradient} sm:grid-cols-2`}>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-bold text-cream">{o.title}</h2>
              <p className="mt-2 text-cream/70">{o.description}</p>
              <CopyCode code={o.code} />
              <Link href={data.btnLink} className="btn-gold mt-4 w-fit">{data.btnText}</Link>
            </div>
            <Img src={o.image} alt={o.title} className="h-56 w-full object-cover sm:h-full" />
          </div>
        ))}
      </section>
      <p className="container-x pb-16 text-center text-xs text-cream/45">{data.note}</p>
    </>
  );
}
