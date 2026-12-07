import type { ChefsPreviewData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function TeamSection({ data }: { data: ChefsPreviewData }) {
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.members.map((c) => (
          <div key={c.name} className="group card-dark overflow-hidden text-center">
            <div className="aspect-[4/5] overflow-hidden"><Img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="p-5"><h3 className="font-serif text-xl text-cream">{c.name}</h3><p className="text-sm text-gold">{c.role}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
