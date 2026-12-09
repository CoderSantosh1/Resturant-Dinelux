import type { SignatureDishesData, MenuCatalogData, MenuItem } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

export default function SignatureDishesSection({ data, catalog }: { data: SignatureDishesData; catalog: MenuCatalogData }) {
  const dishes = data.itemIds.map((id) => catalog.items.find((m) => m.id === id)).filter((m): m is MenuItem => Boolean(m));
  return (
    <section className="container-x py-20">
      <SectionTitle eyebrow={data.tagline} title={data.title} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map((m) => (
          <div key={m.id} className="text-center">
            <Img src={m.image} alt={m.imageAlt} className="mx-auto aspect-square w-48 rounded-full border-4 border-gold/30 object-cover" />
            <h3 className="mt-4 font-serif text-xl text-ink">{m.name}</h3><p className="text-gold-dark">{catalog.currency}{m.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
