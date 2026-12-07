import type { Metadata } from "next";
import data from "@/data/data.json";
import CartSection from "@/components/sections/Cart/CartSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.Cart.variants.DineLuxCart1.title };

export default function CartPage() {
  return (
    <>
      <CartSection data={sections.Cart.variants.DineLuxCart1} />
    </>
  );
}
