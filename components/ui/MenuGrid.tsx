"use client";
import { useState } from "react";
import type { MenuCatalogData } from "@/type/section";
import { useCart } from "@/components/common/Cart/CartContext";
import Img from "./Img";
import { Plus } from "./Icons";

type Props = { catalog: MenuCatalogData; limit?: number; showFilter?: boolean; showSearch?: boolean };

export default function MenuGrid({ catalog, limit, showFilter = true, showSearch = false }: Props) {
  const all = catalog.categories[0];
  const [cat, setCat] = useState(all);
  const [q, setQ] = useState("");
  const { add } = useCart();
  let list = catalog.items.filter((m) => (cat === all || m.category === cat) && m.name.toLowerCase().includes(q.toLowerCase()));
  if (limit) list = list.slice(0, limit);

  return (
    <div>
      {(showFilter || showSearch) && (
        <div className="mb-8 flex flex-col items-center gap-4">
          {showFilter && (
            <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
              {catalog.categories.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${cat === c ? "border-gold bg-gold text-ink" : "border-white/15 text-cream/80 hover:border-gold hover:text-gold"}`}>{c}</button>
              ))}
            </div>
          )}
          {showSearch && <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={catalog.searchPlaceholder} aria-label={catalog.searchPlaceholder} className="input max-w-md" />}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((m) => (
          <article key={m.id} className="group card-dark overflow-hidden transition hover:-translate-y-1 hover:border-gold/40">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={m.image} alt={m.imageAlt} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] text-gold">{m.category}</span>
            </div>
            <div className="p-5">
              <h3 className="font-serif text-xl text-cream">{m.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-cream/55">{m.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-semibold text-gold">{catalog.currency}{m.price.toFixed(2)}</span>
                <button onClick={() => add({ id: m.id, name: m.name, price: m.price, img: m.image })} aria-label={`Add ${m.name} to cart`} className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink"><Plus /></button>
              </div>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="col-span-full text-center text-cream/60">{catalog.emptyText}</p>}
      </div>
    </div>
  );
}
