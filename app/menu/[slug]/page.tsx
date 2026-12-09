import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import DishDetailSection from "@/components/sections/Menu/DishDetailSection";

const sections = data.categories.Restaurant.sections;
// pages["menu-detail"].expand = "MenuCatalog.items"
const dishes = sections.MenuCatalog.variants.DineLuxMenuCatalog1.items;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dishes.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dish = dishes.find((d) => d.slug === slug);
  return dish ? { title: dish.name, description: dish.description } : {};
}

export default async function DishDetail({ params }: Props) {
  const { slug } = await params;
  const dish = dishes.find((d) => d.slug === slug);
  if (!dish) notFound();
  return (
    <DishDetailSection
      data={sections.DishDetail.variants.DineLuxDishDetail1}
      dish={dish}
      dishes={dishes}
      legend={sections.DietaryInfo.variants.DineLuxDietary1.legend}
    />
  );
}
