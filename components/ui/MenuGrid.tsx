"use client";
import { useState } from "react";
import Link from "next/link";
import type { MenuCatalogData } from "@/type/section";
import Img from "./Img";
import EnquireButton from "./EnquireButton";

type Props = { catalog: MenuCatalogData; limit?: number; showFilter?: boolean; showSearch?: boolean };

export default function MenuGrid({ catalog, limit, showFilter = true, showSearch = false }: Props) {
  const all = catalog.categories[0];
  const [cat, setCat] = useState(all);
  const [q, setQ] = useState("");
  
  let list = catalog.items.filter((m) => (cat === all || m.category === cat) && m.name.toLowerCase().includes(q.toLowerCase()));
  if (limit) list = list.slice(0, limit);

  return (
    <div>
      {(showFilter || showSearch) && (
        <div className="mb-8 flex flex-col items-center gap-4">
          {showFilter && (
           <div className="flex max-w-full gap-2 overflow-x-auto pb-1 scrollbar-none">
              {catalog.categories.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${cat === c ? "border-gold bg-gold text-ink" : "border-line text-ink/80 hover:border-gold hover:text-gold-dark"}`}>{c}</button>
              ))}
            </div>
          )}
          {showSearch && <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={catalog.searchPlaceholder} aria-label={catalog.searchPlaceholder} className="input max-w-md" />}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((m) => (
          <article key={m.id} className="group card overflow-hidden transition hover:-translate-y-1 hover:border-gold/40">
            <Link href={`/menu/${m.slug}`} aria-label={m.name} className="relative block aspect-[4/3] overflow-hidden">
              <Img src={m.image} alt={m.imageAlt} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-[11px] font-medium text-gold-dark shadow-sm">{m.category}</span>
            </Link>
            <div className="p-5">
              <h3 className="font-serif text-xl text-ink"><Link href={`/menu/${m.slug}`} className="hover:text-gold-dark">{m.name}</Link></h3>
              <p className="mt-1 line-clamp-2 text-sm text-ink/65">{m.description}</p>
              <div className="mt-4 flex items-center justify-between">
                {/* <span className="text-lg font-semibold text-gold-dark">{catalog.currency}{m.price.toFixed(2)}</span> */}
                <Link href={`/menu/${m.slug}`} className="text-sm font-medium text-gold-dark hover:underline">{catalog.viewText} →</Link>
                <EnquireButton product={m.name} label={catalog.enquireText} />
              </div>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="col-span-full text-center text-ink/70">{catalog.emptyText}</p>}
      </div>
    </div>
  );
}
