"use client";
import type { FooterData } from "@/type/section";
import { useCart } from "@/components/common/Cart/CartContext";

export default function NewsletterForm({ data }: { data: FooterData["newsletter"] }) {
  const { notify } = useCart();
  return (
    <form className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); notify(data.successMessage); }}>
      <input type="email" required placeholder={data.placeholder} aria-label={data.placeholder} className="input" />
      <button className="btn-gold shrink-0">{data.buttonText}</button>
    </form>
  );
}
