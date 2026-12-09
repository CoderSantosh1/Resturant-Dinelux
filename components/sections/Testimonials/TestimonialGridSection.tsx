import type { TestimonialGridData } from "@/type/section";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { Star } from "@/components/ui/Icons";

export default function TestimonialGridSection({ data }: { data: TestimonialGridData }) {
  return (
    <section className="container-x py-16">
      <div className="mb-12 flex flex-col items-center gap-2 text-center">
        <p className="font-serif text-6xl text-gold-dark">{data.rating}</p>
        <div className="flex text-gold-dark">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-6 w-6" />)}</div>
        <p className="text-sm text-ink/70">{data.ratingText}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.testimonials.map((t, i) => <TestimonialCard key={i} t={t} />)}</div>
    </section>
  );
}
