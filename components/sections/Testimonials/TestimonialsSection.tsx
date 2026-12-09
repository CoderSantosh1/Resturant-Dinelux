import type { TestimonialData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";
import TestimonialCard from "@/components/ui/TestimonialCard";

export default function TestimonialsSection({ data }: { data: TestimonialData }) {
  return (
    <section className="bg-shell py-20">
      <div className="container-x">
        <SectionTitle eyebrow={data.tagline} title={data.title} />
        <div className="grid gap-6 md:grid-cols-3">{data.testimonials.map((t, i) => <TestimonialCard key={i} t={t} />)}</div>
      </div>
    </section>
  );
}
