import Link from "next/link";
import type { FaqData } from "@/type/section";
import Accordion from "@/components/ui/Accordion";

export default function FaqAccordionSection({ data }: { data: FaqData }) {
  return (
    <section className="bg-cream py-16">
      <div className="container-x max-w-3xl">
        <Accordion items={data.faqs} />
        <div className="mt-10 rounded-2xl bg-paper p-8 text-center">
          <h2 className="font-serif text-2xl text-ink">{data.ctaTitle}</h2>
          <p className="mt-2 text-ink/70">{data.ctaText}</p>
          <Link href={data.ctaBtnLink} className="btn-gold mt-5">{data.ctaBtnText}</Link>
        </div>
      </div>
    </section>
  );
}
