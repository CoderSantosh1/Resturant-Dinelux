import Link from "next/link";
import type { CtaBannerData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function CtaBanner({ data }: { data: CtaBannerData }) {
  return (
    <section className="container-x py-16">
      <div className="relative overflow-hidden rounded-3xl border border-gold/20">
        <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
        <div className="relative text-shadow flex flex-col items-start gap-5 p-8 sm:p-12 lg:p-16">
          <h2 className="max-w-xl font-serif text-3xl font-bold text-cream sm:text-4xl">{data.title}</h2>
          <p className="max-w-lg text-cream/70">{data.description}</p>
          <Link href={data.btnLink} className="btn-gold">{data.btnText}</Link>
        </div>
      </div>
    </section>
  );
}
