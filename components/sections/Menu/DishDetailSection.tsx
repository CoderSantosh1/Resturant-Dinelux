import Link from "next/link";
import type { DishDetailData, DietaryData, MenuItem } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";
import EnquireButton from "@/components/ui/EnquireButton";
import DietaryBadges from "@/components/ui/DietaryBadges";

/** pages["menu-detail"].expand = "MenuCatalog.items" → `dish` is one item of that array */
export default function DishDetailSection({ data, dish, dishes, legend }: { data: DishDetailData; dish: MenuItem; dishes: MenuItem[]; legend: DietaryData["legend"] }) {
  const others = dishes.filter((d) => d.slug !== dish.slug);
  const related = [...others.filter((d) => d.category === dish.category), ...others.filter((d) => d.category !== dish.category)].slice(0, data.relatedLimit);

  return (
    <>
      <section className="bg-paper pt-28 pb-16">
        <div className="container-x">
          <Link href={data.backLink} className="text-sm font-medium text-gold-dark hover:underline">{data.backText}</Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <Img src={dish.image} alt={dish.imageAlt} className="aspect-[4/3] w-full object-cover" />
            </div>
            <div>
              <p className="eyebrow">{dish.category}</p>
              <h1 className="mt-3 font-serif text-4xl font-bold text-ink sm:text-5xl">{dish.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-ink/70">{dish.description}</p>

              <h2 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">{data.dietaryTitle}</h2>
              <DietaryBadges codes={dish.dietary} legend={legend} className="mt-2" />

              <div className="card mt-7 p-6">
                <h2 className="font-serif text-xl text-ink">{data.ingredientsTitle}</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {dish.ingredients.map((i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-ink/75"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{i}</li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-sm text-ink/65">
                  <span className="font-medium text-ink">{data.allergensTitle}:</span> {dish.allergens.length ? dish.allergens.join(", ") : data.noAllergensText}
                  <Link href={data.dietaryLink} className="ml-2 text-gold-dark underline underline-offset-2">{data.dietaryLinkText}</Link>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <EnquireButton product={dish.name} label={data.enquireText} className="btn-gold" />
                <Link href={data.reserveLink} className="btn-outline">{data.reserveText}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-shell py-16">
        <div className="container-x">
          <SectionTitle title={data.relatedTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/menu/${r.slug}`} className="group card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden"><Img src={r.image} alt={r.imageAlt} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-5">
                  <p className="text-xs font-medium text-gold-dark">{r.category}</p>
                  <h3 className="mt-1 font-serif text-xl text-ink group-hover:text-gold-dark">{r.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-ink/65">{r.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
