import type { EventHostingData } from "@/type/section";
import Img from "@/components/ui/Img";
import SmartForm from "@/components/ui/SmartForm";
import { Check } from "@/components/ui/Icons";

export default function EventHostingSection({ data }: { data: EventHostingData }) {
  return (
    <section className="bg-coal py-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Img src={data.image} alt={data.imageAlt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
        <div>
          <h2 className="font-serif text-3xl text-cream sm:text-4xl">{data.title}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.eventTypes.map((x) => <li key={x} className="flex items-center gap-2 text-cream/80"><Check className="h-5 w-5 text-gold" />{x}</li>)}
          </ul>
          <div className="mt-8"><SmartForm submitLabel={data.submitText} success={data.successMessage} fields={data.fields} /></div>
        </div>
      </div>
    </section>
  );
}
