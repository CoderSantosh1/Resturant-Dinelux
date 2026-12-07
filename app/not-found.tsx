import type { Metadata } from "next";
import Link from "next/link";
import data from "@/data/data.json";
import type { NotFoundData } from "@/type/section";
import Img from "@/components/ui/Img";

const notFoundData: NotFoundData = data.common.NotFound;

export const metadata: Metadata = { title: notFoundData.title };

export default function NotFound() {
  const d = notFoundData;
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-20 text-center">
      <Img src={d.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink" />
      <div className="relative animate-fade-up">
        <p className="font-serif text-[7rem] font-bold leading-none text-gold sm:text-[10rem]">{d.code}</p>
        <h1 className="font-serif text-3xl text-cream sm:text-4xl">{d.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-cream/60">{d.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={d.buttonUrl} className="btn-gold">{d.buttonText}</Link>
          <Link href={d.secondaryButtonUrl} className="btn-outline">{d.secondaryButtonText}</Link>
        </div>
      </div>
    </section>
  );
}
