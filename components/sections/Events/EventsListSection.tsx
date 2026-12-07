import type { EventsListData } from "@/type/section";
import Img from "@/components/ui/Img";
import { Calendar } from "@/components/ui/Icons";

export default function EventsListSection({ data }: { data: EventsListData }) {
  return (
    <section className="container-x py-16">
      <h2 className="mb-8 text-center font-serif text-3xl text-cream">{data.title}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {data.events.map((e) => (
          <div key={e.title} className="card-dark overflow-hidden">
            <Img src={e.image} alt={e.title} className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <p className="flex items-center gap-2 text-xs text-gold"><Calendar className="h-4 w-4" />{e.date}</p>
              <h3 className="mt-2 font-serif text-xl text-cream">{e.title}</h3><p className="mt-1 text-sm text-cream/60">{e.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
