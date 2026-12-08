import type { RoomsData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function RoomsGridSection({ data }: { data: RoomsData }) {
  return (
    <section className="container-x py-16">
      <SectionTitle eyebrow={data.tagline} title={data.title} />
      <div className="grid gap-6 md:grid-cols-3">
        {data.rooms.map((r) => (
          <div key={r.name} className="group relative overflow-hidden rounded-3xl">
            <Img src={r.image} alt={r.name} className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 p-6"><h3 className="font-serif text-2xl text-cream">{r.name}</h3><p className="text-gold">{r.capacity}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
