import type { FeaturesData } from "@/type/section";
import { Icon } from "@/components/ui/Icons";

export default function FeaturesSection({ data }: { data: FeaturesData }) {
  return (
    <section id="next" className="container-x grid scroll-mt-20 gap-4 pt-16 pb-8 sm:grid-cols-2 lg:grid-cols-4">
      {data.items.map((f) => (
        <div key={f.title} className="card-dark flex items-center gap-4 p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold"><Icon name={f.icon} className="h-6 w-6" /></span>
          <div><h3 className="font-semibold text-cream">{f.title}</h3><p className="text-sm text-cream/55">{f.description}</p></div>
        </div>
      ))}
    </section>
  );
}
