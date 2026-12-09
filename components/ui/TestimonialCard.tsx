import type { TestimonialItem } from "@/type/section";
import Img from "./Img";
import { Star } from "./Icons";

export default function TestimonialCard({ t }: { t: TestimonialItem }) {
  return (
    <figure className="flex h-full flex-col items-center rounded-2xl bg-cream p-6 text-center text-ink shadow-xl">
      <Img src={t.image} alt={t.name} className="h-20 w-20 rounded-full border-4 border-gold object-cover" />
      <div className="mt-3 flex gap-0.5 text-gold-dark">{Array.from({ length: 5 }, (_, i) => <Star key={i} filled={i < t.rating} />)}</div>
      <blockquote className="mt-3 flex-1 font-serif text-lg italic">“{t.text}”</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-gold-dark">— {t.name}</figcaption>
    </figure>
  );
}
